/**
 * Whether a push earns a deployment.
 *
 *   node scripts/vercel-ignore.test.mjs
 *
 * Every case below is a real commit out of this repository's history rather
 * than a fixture, because the rule is only worth anything if it agrees with
 * what actually happened. Deployment storage filled up on 6 September 2026 and
 * the cause was three deployments per article published before a word of it was
 * public: the draft, its placeholder cover, and the screenshots fetched for it.
 *
 * A wrong skip is the expensive failure — the site silently stops matching the
 * repository — so the cases that must BUILD are the ones that matter here.
 */
import { execFileSync } from 'node:child_process';
import { decide } from './vercel-ignore.mjs';

let failed = 0;
let skipped = 0;

/**
 * Whether a commit is in this clone at all.
 *
 * The cases are real commits, so a shallow clone — the default for a CI
 * checkout, and for a cloud session — simply does not have most of them.
 * decide() then fails open and says "build", which is right for Vercel and
 * reads as six failures here. A missing commit is reported as a skip instead;
 * the CI workflow fetches the full history so that nothing is skipped there.
 */
function have(sha) {
  try {
    execFileSync('git', ['cat-file', '-e', `${sha}^{commit}`], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function check(name, got, want) {
  if (got === null) {
    console.log(`SKIP  ${name} (commit not in this clone)`);
    skipped += 1;
  } else if (got === want) console.log(`PASS  ${name}`);
  else {
    console.error(`FAIL  ${name}\n        expected ${want ? 'build' : 'skip'}, got ${got ? 'build' : 'skip'}`);
    failed += 1;
  }
}

/** decide() between two commits, or null when either is missing here. */
const between = (base, head) => (have(base) && have(head) ? decide(base, head).build : null);

/** decide() against a single commit and its parent. */
const at = (sha) => (have(sha) && have(`${sha}^`) ? decide(`${sha}^`, sha).build : null);

/* ------------------------------------------------------- must not build --- */

check('a draft arriving with its placeholder cover', at('652d362'), false);
check('screenshots fetched for a piece still in draft', at('36aabfb'), false);
check('a feed harvest', at('cfddc99'), false);
check('the social ledger', at('32ef392'), false);
check('cards drawn for Instagram', at('0a98bdb'), false);

// Article images are served by GitHub Pages from main and are not in any
// deployment (scripts/strip-blog-images.mjs, since 20 September), so the
// evening frames and the blog's link preview never need a build to be seen.
check('the evening story frames', at('1fd8e0e'), false);
check("cards and the blog's link preview", at('7ac48bf'), false);

/* ----------------------------------------------------------- must build --- */

check('the moment draft: true comes off', at('cdecab5'), true);
check('a change to the site itself', at('2b27c82'), true);

// New artwork and the site code that shows it, in one commit: the code is
// what makes it a build.
check('artwork landing with the code that uses it', at('92b14ab'), true);

/* --------------------------------------------------- the multi-commit push --
 *
 * The reason this compares against VERCEL_GIT_PREVIOUS_SHA and not HEAD^.
 *
 * These three landed together: an article went live, then two bookkeeping
 * commits followed it. Judged against its own parent the tip is a ledger write
 * and nothing more, and skipping it would leave the article written, committed,
 * and absent from the site. Judged against the last commit that actually
 * deployed, the publication is inside the span.
 */

check('the tip alone reads as bookkeeping', between('0a98bdb', '32ef392'), false);
check('the span since the last deploy carries the publication', between('36aabfb', '32ef392'), true);

if (skipped) console.log(`\n${skipped} skipped: fetch the full history (git fetch --unshallow) to run them`);
console.log(failed ? `\n${failed} failing` : '\nall good');
process.exit(failed ? 1 : 0);
