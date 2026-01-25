# Git Commit and Push Skill

## Description
Automates the git workflow: status check, add files, commit, push to current branch, and display PR creation URL.

## Usage
When user says "commit and push" or similar, execute this workflow.

## Steps

1. **Check status and diff**
   ```bash
   git status
   git diff --stat
   ```

2. **Add all modified and new files**
   ```bash
   git add .
   ```

3. **Create commit**
   - If user provided a commit message, use it
   - Otherwise, generate a concise commit message based on the changes
   - Format: `<type>: <short description>` (max 3 lines)
   - Types: feat, fix, style, refactor, docs, chore

   ```bash
   git commit -m "commit message here"
   ```

4. **Push to current branch**
   ```bash
   git push git@github-personal:ooghre/personal-website.git $(git branch --show-current)
   ```

5. **Display PR URL**
   Extract and show the PR creation URL from the push output.

## Examples

### User: "commit and push"
→ Execute full workflow with auto-generated commit message

### User: "commit and push with message: fix typo in about page"
→ Execute workflow using provided commit message: "fix: typo in about page"

### User: "push this"
→ Execute full workflow with auto-generated commit message

## Notes
- Always use git@github-personal for this repo (SSH config)
- Keep commit messages concise (3 lines max per CLAUDE.md)
- Run git status and diff in parallel for speed
