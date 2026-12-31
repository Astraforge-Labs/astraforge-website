---
title: "Convergence 1.0: what is new in the release candidate"
summary: Version 0.1 was for one person on one PC. Version 1.0.0rc1 puts the chat first, works for teams, and shows clearly what it cannot do yet.
category: Release note
status: Release candidate
date: 2026-12-31
---

[AstraForge Convergence](/projects/convergence/) 1.0.0rc1 is on the main branch. It is a release candidate: ready to try, and not yet for work that you cannot afford to lose.

## Your words come first

- The chat is the first page. It looks things up, opens the right page, and creates or changes projects, tickets, sprints, events, to-dos and documents.
- Small changes happen at once, with Undo. Large ones, and those that cannot be taken back, wait for your yes.
- Give it a PDF, Word, Excel or PowerPoint file. Get documents and tables back, as Word, Excel or PDF.
- Ask for a page with the numbers and charts that you need, and pin it to the menu.
- Other AI assistants can connect through the Model Context Protocol. They can prepare a change and never approve one.

## For teams

- Divisions, teams, guests, ready-made roles and your own.
- Sign-in with a password and a code, or with your company account.
- Teams do not see each other's work. On a server, the database checks this a second time.
- Whoever asks for a release, an exception or a strong right does not decide it alone.
- Legal hold, retention, a check for passwords and keys in texts, and a history that shows if it was changed.

## From plan to release

- Boards with your own states and fields, a backlog, dependencies, a calendar, and sync with Jira and Azure Boards.
- GitHub, GitLab and Azure Repos in one place, with an extension for Visual Studio Code.
- Security issues with owners and deadlines. A fix counts only when a new scan no longer finds the problem.
- Releases with approvals, freezes, test results and signed evidence.

## Where it runs

On your own PC with only Python, or on a server with Linux, Windows Server, containers or Azure, and PostgreSQL.

## What it cannot do yet

- One request that sets up a whole project from a file is not reliable yet, above all with a small model. This is what we work on next.
- The connections were tested against simulated replies, not live accounts.
- No independent security test has been done.
- The Azure files have not been tried in a real subscription.

The [changelog](https://github.com/Astraforge-Labs/Astraforge-Convergence/blob/main/CHANGELOG.md) has every change.
