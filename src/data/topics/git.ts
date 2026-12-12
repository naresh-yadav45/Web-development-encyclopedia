import { t } from './helper';
import type { RawTopic } from '../../types';

export const git: RawTopic[] = [
  t('Introduction to Git', 'Beginner',
    'Git is a distributed version control system that records snapshots of your project so you can track changes, undo mistakes and collaborate.',
    ['Every clone of a repository contains the full history, so most operations are local and fast. A commit is a snapshot with a message, an author and a pointer to its parent.',
     'Git has three areas: the working directory (your files), the staging area (changes selected for the next commit) and the repository (committed history).'],
    ['bash', `git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"`],
    ['bash', `git init
git status
git add .
git commit -m "Initial commit"
git log --oneline`],
    'A new repository is created and the log shows one commit such as "a1b2c3d Initial commit".',
    ['Committing without configuring name and email.', 'Treating Git as a backup tool instead of a history of meaningful changes.'],
    ['Commit small, logical changes.', 'Write clear commit messages.'],
    ['Git tracks history through commits.', 'Working directory, staging area, repository.']),

  t('Git vs GitHub', 'Beginner',
    'Git is the version control tool that runs on your computer, while GitHub is a hosting service built around Git repositories with collaboration features.',
    ['You can use Git without GitHub. GitHub adds remote hosting, pull requests, issues, code review, Actions (CI/CD) and project management. Alternatives with the same role are GitLab and Bitbucket.',
     'A remote is a named link (usually origin) from your local repository to a hosted copy.'],
    ['text', `Git     : tool on your machine (commits, branches, merges)
GitHub  : website for hosting repositories + collaboration
Remote  : link between them, named "origin" by default`],
    ['bash', `git remote add origin https://github.com/your-name/your-repo.git
git remote -v
git push -u origin main`],
    'The local repository is connected to GitHub and the main branch is uploaded.',
    ['Confusing Git commands with GitHub features.', 'Committing secrets to a public repository.'],
    ['Keep secrets out of the repository.', 'Use SSH keys or credential helpers for authentication.'],
    ['Git is the tool, GitHub is the host.', 'Remotes connect them.']),

  t('git init', 'Beginner',
    'git init creates a new Git repository by adding a hidden .git directory that stores all version history.',
    ['Run it in the root of a project. Nothing is tracked until you add and commit files. The default branch name can be configured with init.defaultBranch.',
     'Never run git init inside another repository unless you intend to create a nested one, and do not delete .git unless you want to discard the history.'],
    ['bash', `git init
git init my-project
git config --global init.defaultBranch main`],
    ['bash', `mkdir notes && cd notes
git init
echo "# Notes" > README.md
git add README.md
git commit -m "Add README"`],
    'Initialized empty Git repository, then the first commit records README.md.',
    ['Initializing in the wrong folder (such as the home directory).', 'Deleting .git by accident.'],
    ['Check with git status after init.', 'Add a .gitignore early.'],
    ['git init starts tracking a project.', 'The .git folder holds the history.']),

  t('git clone', 'Beginner',
    'git clone copies an existing remote repository, including its full history, to your computer.',
    ['It sets up the origin remote automatically and checks out the default branch. HTTPS and SSH URLs are both supported. Use --depth 1 for a shallow clone when you only need the latest snapshot.',
     'Cloning into a named folder is done with a second argument.'],
    ['bash', `git clone <repository-url> [folder]
git clone --depth 1 <repository-url>`],
    ['bash', `git clone https://github.com/vitejs/vite.git my-vite
cd my-vite
git remote -v
git branch -a`],
    'A folder my-vite is created containing the project; origin points to the GitHub URL.',
    ['Cloning huge repositories fully when a shallow clone is enough.', 'Cloning into an existing non-empty folder.'],
    ['Use SSH for frequent pushes.', 'Check the remote with git remote -v.'],
    ['Clone downloads a repository and its history.', 'origin is set up automatically.']),

  t('git add', 'Beginner',
    'git add moves changes from the working directory to the staging area, selecting what goes into the next commit.',
    ['You can stage individual files, folders, everything (git add .) or even parts of files with git add -p. Staging lets you split unrelated changes into separate, focused commits.',
     'git status shows what is staged, modified or untracked, and git restore --staged unstages a file.'],
    ['bash', `git add file.txt
git add src/
git add .
git add -p`],
    ['bash', `git status
git add index.html styles.css
git status
git restore --staged styles.css`],
    'After add, both files are listed under "Changes to be committed"; restore --staged moves styles.css back to unstaged.',
    ['Using git add . without checking status and committing unwanted files.', 'Staging secrets or build artifacts.'],
    ['Review with git diff --staged.', 'Use git add -p to stage in pieces.'],
    ['Staging selects changes for a commit.', 'Check status before committing.']),

  t('git commit', 'Beginner',
    'git commit saves the staged changes as a snapshot in the repository history with a message.',
    ['Good messages use a short imperative summary (about 50 characters), optionally followed by a blank line and a detailed explanation of why the change was made. Commits should be small and focused.',
     'git commit --amend edits the last commit if it has not been pushed. Conventional Commits (feat:, fix:, docs:) is a popular message format.'],
    ['bash', `git commit -m "Add login form validation"
git commit --amend
git commit -am "Fix typo"`],
    ['bash', `git add src/Login.tsx
git commit -m "feat: validate email on login form" -m "Shows an inline error and prevents submit when the email format is invalid."
git log --oneline -1`],
    'The log shows the new commit hash followed by "feat: validate email on login form".',
    ['Vague messages such as "update" or "fix stuff".', 'Amending commits that were already pushed and shared.'],
    ['Explain why, not just what.', 'Commit often with focused changes.'],
    ['A commit is a snapshot with a message.', 'Small commits make history useful.']),

  t('git push', 'Beginner',
    'git push uploads your local commits to a remote repository.',
    ['The first push of a new branch uses -u to set the upstream, so later git push and git pull need no arguments. If the remote has commits you do not have, Git rejects the push and you must pull or rebase first.',
     'Avoid force pushing shared branches; if you must, use --force-with-lease, which refuses to overwrite work you have not seen.'],
    ['bash', `git push
git push -u origin feature/login
git push --force-with-lease`],
    ['bash', `git switch -c feature/login
git add .
git commit -m "feat: add login page"
git push -u origin feature/login`],
    'The branch appears on GitHub, ready for a pull request.',
    ['Using git push --force on shared branches.', 'Pushing directly to main without review.'],
    ['Pull before you push.', 'Prefer --force-with-lease when rewriting your own branch.'],
    ['push uploads commits to a remote.', '-u sets the upstream for later pushes.']),

  t('git pull', 'Beginner',
    'git pull downloads new commits from a remote branch and integrates them into your current branch (fetch plus merge or rebase).',
    ['By default pull performs a fetch followed by a merge. With --rebase it replays your local commits on top of the remote ones for a linear history. Always commit or stash local changes before pulling.',
     'If the same lines were changed on both sides, Git stops with a merge conflict that you must resolve.'],
    ['bash', `git pull
git pull --rebase
git config --global pull.rebase true`],
    ['bash', `git status          # working tree clean?
git pull --rebase origin main
git log --oneline --graph -5`],
    'Remote commits are applied beneath your local commits, giving a straight line of history.',
    ['Pulling with uncommitted changes.', 'Blindly accepting merge results without testing.'],
    ['Pull regularly.', 'Run tests after integrating changes.'],
    ['pull = fetch + integrate.', 'Conflicts need manual resolution.']),

  t('git fetch', 'Intermediate',
    'git fetch downloads new commits and branches from a remote without changing your working files or current branch.',
    ['Fetch updates remote-tracking branches such as origin/main. You can then inspect changes with git log or git diff before merging them. It is the safe way to look at what others have done.',
     'git fetch --prune also removes remote-tracking branches that were deleted on the remote.'],
    ['bash', `git fetch
git fetch --prune
git log HEAD..origin/main --oneline`],
    ['bash', `git fetch origin
git diff main origin/main --stat
git merge origin/main`],
    'The diff shows which files changed on the remote; the merge then brings them into your branch.',
    ['Confusing fetch with pull.', 'Forgetting to prune stale branches.'],
    ['Fetch before deciding how to integrate.', 'Prune regularly.'],
    ['fetch downloads without merging.', 'It updates remote-tracking branches only.']),

  t('Branches', 'Beginner',
    'A branch is a lightweight movable pointer to a commit that lets you develop features in isolation.',
    ['Create branches freely, because they are cheap. Use git switch -c name to create and move to a branch and git branch to list them. A common workflow is to keep main stable and open short-lived feature branches.',
     'Delete merged branches with git branch -d to keep the repository tidy.'],
    ['bash', `git branch
git switch -c feature/search
git switch main
git branch -d feature/search`],
    ['bash', `git switch -c fix/navbar-overflow
echo "/* fix */" >> styles.css
git commit -am "fix: prevent navbar overflow on mobile"
git switch main
git log --oneline --graph --all -5`],
    'The fix lives on its own branch and main is untouched until you merge.',
    ['Working directly on main for everything.', 'Keeping long-lived branches that drift far from main.'],
    ['Use descriptive branch names.', 'Merge or delete branches promptly.'],
    ['Branches isolate work.', 'They are cheap pointers.']),

  t('Merge', 'Intermediate',
    'git merge combines the history of another branch into the current branch, either by fast-forwarding or by creating a merge commit.',
    ['A fast-forward happens when the current branch has no new commits, so Git just moves the pointer. Otherwise Git creates a merge commit with two parents. Use --no-ff to always record a merge commit.',
     'Switch to the branch that should receive the changes first, then run git merge other-branch.'],
    ['bash', `git switch main
git merge feature/search
git merge --no-ff feature/search`],
    ['bash', `git switch main
git pull
git merge --no-ff feature/search -m "Merge feature/search"
git push
git branch -d feature/search`],
    'main now contains the feature work with an explicit merge commit.',
    ['Merging while on the wrong branch.', 'Merging without updating main first.'],
    ['Pull latest main before merging.', 'Run tests after merging.'],
    ['Merge combines branch histories.', 'Fast-forward moves the pointer only.']),

  t('Rebase', 'Advanced',
    'git rebase replays your commits on top of another base, producing a linear history instead of a merge commit.',
    ['Rebasing a feature branch onto main makes it look as if you started from the latest main. Interactive rebase (git rebase -i) lets you squash, reorder, edit and drop commits to clean up history before a pull request.',
     'Rebase rewrites commit hashes, so never rebase commits that others already use. The golden rule: rebase only local or personal branches.'],
    ['bash', `git switch feature/search
git rebase main
git rebase -i HEAD~3`],
    ['bash', `git fetch origin
git rebase origin/main
# resolve conflicts if any, then:
git add .
git rebase --continue
git push --force-with-lease`],
    'Your commits now sit on top of the latest main in a straight line.',
    ['Rebasing shared branches.', 'Using git push --force instead of --force-with-lease after a rebase.'],
    ['Rebase local work, merge shared work.', 'Squash fixup commits before review.'],
    ['Rebase rewrites history for linearity.', 'Never rebase published shared history.']),

  t('Merge Conflicts', 'Intermediate',
    'A merge conflict occurs when Git cannot automatically combine changes because both branches modified the same lines.',
    ['Git marks conflicts in the file with <<<<<<<, ======= and >>>>>>> lines. You edit the file to keep the correct result, remove the markers, stage the file and finish with commit (merge) or rebase --continue.',
     'git merge --abort or git rebase --abort returns to the state before the operation. Small, frequent merges reduce conflicts.'],
    ['text', `<<<<<<< HEAD
const title = "Welcome";
=======
const title = "Hello";
>>>>>>> feature/greeting`],
    ['bash', `git merge feature/greeting
# CONFLICT (content): Merge conflict in src/App.js
# edit the file, choose the right code, delete the markers
git add src/App.js
git commit
# or abandon the merge:
git merge --abort`],
    'After you resolve and commit, the merge completes; with --abort everything returns to the previous state.',
    ['Leaving conflict markers in the code.', 'Resolving without understanding both changes.'],
    ['Talk to the author when unsure.', 'Run the app and tests after resolving.'],
    ['Conflicts need a human decision.', 'abort is always available.']),

  t('Pull Requests', 'Intermediate',
    'A pull request (PR) is a GitHub feature where you propose changes from one branch to another so others can review, discuss and approve them before merging.',
    ['A good PR is small, has a clear title and description (what and why), links to the related issue, includes screenshots for UI changes and passes automated checks. Reviewers leave comments and approve or request changes.',
     'Merge options include merge commit, squash and merge, and rebase and merge. Protected branches can require reviews and passing checks.'],
    ['bash', `git push -u origin feature/search
gh pr create --title "feat: add search" --body "Adds Ctrl+K search"`],
    ['text', `Title: feat: add global search with Ctrl+K

What:  Adds a search modal that indexes all topics.
Why:   Users could not find lessons quickly. Closes #12
Test:  npm run build, search "closure", press Enter
Notes: Screenshot attached`],
    'The PR shows the diff, discussion and check results, and can be merged after approval.',
    ['Huge PRs that nobody can review properly.', 'Merging with failing checks.'],
    ['Keep PRs focused.', 'Respond to review comments constructively.'],
    ['PRs enable review before merging.', 'Small PRs are reviewed faster.']),

  t('.gitignore', 'Beginner',
    'A .gitignore file lists patterns of files and folders Git should not track, such as dependencies, build output and secrets.',
    ['Each line is a pattern: node_modules/ ignores a folder, *.log ignores matching files and !keep.log makes an exception. Patterns apply relative to the file location.',
     'Ignoring a file does not stop tracking a file that was already committed. Remove it from the index with git rm --cached. Secrets that were committed once must be rotated, because they remain in history.'],
    ['text', `node_modules/
dist/
.env
.env.local
*.log
.DS_Store`],
    ['bash', `echo ".env" >> .gitignore
git rm --cached .env          # stop tracking an already committed file
git commit -m "chore: ignore .env"
git check-ignore -v .env`],
    '.env is no longer tracked and git check-ignore reports the matching rule.',
    ['Adding .gitignore after committing node_modules or secrets.', 'Assuming removal from the working tree removes it from history.'],
    ['Start every project with a .gitignore.', 'Rotate any secret that was ever committed.'],
    ['.gitignore prevents tracking unwanted files.', 'It does not remove already committed files.']),

  t('GitHub Repository Management', 'Intermediate',
    'Managing a GitHub repository involves a good README, clear structure, issues, labels, branch protection, releases and automation with GitHub Actions.',
    ['A README explains what the project does, how to install and run it and how to contribute. Add a LICENSE, a CONTRIBUTING guide and issue templates. Protect main by requiring pull requests and passing status checks.',
     'GitHub Actions runs workflows (tests, linting, deployments) on events such as push and pull_request. Enable Dependabot and secret scanning for security.'],
    ['yaml', `# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run build`],
    ['text', `Repository checklist
- README with install and run instructions
- LICENSE and CONTRIBUTING.md
- Branch protection on main (PR + passing checks)
- CI workflow for build and tests
- Dependabot and secret scanning enabled
- Releases tagged with semantic versions (v1.2.0)`],
    'Every push runs the workflow and the PR shows a green or red check before merging.',
    ['Empty README files.', 'Pushing directly to main with no checks.'],
    ['Automate checks with Actions.', 'Tag releases using semantic versioning.'],
    ['A healthy repository has docs, checks and protection.', 'Automation catches problems early.']),
];
