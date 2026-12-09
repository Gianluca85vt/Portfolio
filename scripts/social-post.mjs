/**
 * Posts a published article to the Facebook Page and to Bluesky.
 *
 *   node scripts/social-post.mjs <slug> [<slug>...]
 *
 * Needs META_PAGE_ID and META_PAGE_TOKEN in the environment. The token is a
 * Page token derived from a long-lived user token, so it does not expire;
 * nothing here ever prints it.
 *
 * Articles no longer go to Instagram: Gianluca asked for that on 9 December
 * 2026. The Instagram leg and the portrait card drawn for it are gone; older
 * entries in the ledger keep their `instagram` ids as a record. What reaches
 * Instagram now is what he posts there himself, the weekly Reel included.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tagged } from '../src/lib/utm.ts';
import { blueskyConfigured, postToBluesky } from './bluesky.mjs';

const GRAPH = 'https://graph.facebook.com/v26.0';
const SITE = 'https://www.gianlucascattarella.it';
const LEDGER = 'notes/social-posted.json';

// Modest and specific: a wall of thirty tags reads as a bot. Kept in one file
// because the Reel captions, written elsewhere, use the same set.
const TAGS = JSON.parse(await readFile(new URL('../src/data/social-tags.json', import.meta.url), 'utf8'));

function frontmatter(text) {
  const block = text.replace(/\r\n?/g, '\n').match(/^---\n([\s\S]*?)\n---/);
  if (!block) return {};
  const out = {};
  for (const line of block[1].split('\n')) {
    const kv = line.match(/^([a-zA-Z]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
  }
  return out;
}

/**
 * Every Graph call goes through here so that a failure reports the endpoint and
 * Meta's own message, which is the only thing that makes these debuggable. The
 * token is in the body rather than the query string so it stays out of logs
 * that record URLs.
 */
async function graph(path, body) {
  const res = await fetch(`${GRAPH}/${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ ...body, access_token: process.env.META_PAGE_TOKEN }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) {
    const e = json.error ?? {};
    throw new Error(`${path} -> HTTP ${res.status} ${e.message ?? ''} ${e.error_user_msg ?? ''}`.trim());
  }
  return json;
}

async function postToFacebook(article) {
  const tags = (TAGS[article.category] ?? []).join(' ');
  // Facebook shows the whole thing and its links are clickable, so the summary
  // goes in the post itself, with the hashtags under it.
  const message = [article.title, '', article.excerpt, '', tags]
    .filter((line, i) => line !== '' || i > 0)
    .join('\n')
    .trim();

  // Tagged, so a visit from this post is counted as Facebook rather than lost
  // in "Organic Social" with every other network.
  return graph(`${process.env.META_PAGE_ID}/feed`, {
    message,
    link: tagged(article.url, 'facebook', 'social', article.slug),
  });
}

async function readLedger(root) {
  try {
    return JSON.parse(await readFile(join(root, LEDGER), 'utf8'));
  } catch {
    return {};
  }
}

async function main() {
  const root = process.cwd();
  const slugs = process.argv.slice(2);

  for (const name of ['META_PAGE_ID', 'META_PAGE_TOKEN']) {
    if (!process.env[name]) {
      console.error(`${name} is not set — nothing posted.`);
      process.exit(1);
    }
  }

  const ledger = await readLedger(root);
  let changed = false;

  for (const slug of slugs) {
    if (ledger[slug]) {
      console.log(`skip ${slug} — already posted on ${ledger[slug].at}`);
      continue;
    }

    const source = await readFile(join(root, 'src/content/blog', `${slug}.md`), 'utf8');

    // A second guard behind the workflow's own filter. Posting an unapproved
    // draft is not something to leave to one grep.
    if (/^draft:\s*true/m.test(source)) {
      console.log(`skip ${slug} — still a draft`);
      continue;
    }

    const data = frontmatter(source);
    if (!data.title) {
      console.log(`skip ${slug} — no title in the frontmatter`);
      continue;
    }

    const article = {
      title: data.title,
      excerpt: data.excerpt ?? '',
      category: data.category ?? 'Games',
      slug,
      url: `${SITE}/blog/${slug}/`,
    };

    const record = { at: new Date().toISOString() };

    try {
      const fb = await postToFacebook(article);
      record.facebook = fb.id;
      console.log(`facebook  ${slug} -> ${fb.id}`);
    } catch (err) {
      record.facebookError = String(err.message);
      console.log(`::warning::facebook failed for ${slug}: ${err.message}`);
    }

    // Bluesky on its own: a bad day there must not cost Facebook, or the other
    // way round. Skipped quietly until its handle and app password are set.
    if (blueskyConfigured()) {
      try {
        const cover = data.cover && !data.cover.endsWith('.svg') ? join(root, 'public', data.cover) : null;
        record.bluesky = await postToBluesky(article, cover);
        console.log(`bluesky   ${slug} -> ${record.bluesky}`);
      } catch (err) {
        record.blueskyError = String(err.message);
        console.log(`::warning::bluesky failed for ${slug}: ${err.message}`);
      }
    }

    // Only a slug that reached at least one network is written down, so a run
    // where every network failed can be retried.
    if (record.facebook || record.bluesky) {
      ledger[slug] = record;
      changed = true;
    }
  }

  if (changed) {
    await writeFile(join(root, LEDGER), `${JSON.stringify(ledger, null, 2)}\n`);
    console.log(`ledger updated: ${LEDGER}`);
  }
}

// Run only when this file is the entry point. The substring match this used
// to do would also fire for any sibling whose name contains "social-post",
// which means importing one of them would start a real posting run.
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  await main();
}
