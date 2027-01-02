---
title: "Convergence 1.0: what is new in the release candidate"
summary: Version 0.1 was for one person on one PC. Version 1.0.0rc1 puts the chat first, works for teams, and shows clearly what it cannot do yet.
category: Release note
status: Release candidate
date: 2027-01-02
---

[AstraForge Convergence](/projects/convergence/) 1.0.0rc1 is on the main branch. It is a release candidate: ready to try, and not yet for work that you cannot afford to lose.

## Your words come first

- The chat is the first page. It looks things up, opens the right page, and creates or changes projects, tickets, sprints, events, to-dos and documents.
- Changes that you asked for and can take back happen at once, with Undo. Messages to people, changes in other tools and anything that cannot be undone wait for your yes.
- Attach a project plan, and it becomes a project with sprints and tickets.
- A small robot lives on the home page. It wakes up when you connect an AI model.
- Give it a PDF, Word, Excel or PowerPoint file. Get documents and tables back, as Word, Excel or PDF.
- Ask for a page with the numbers and charts that you need, and pin it to the menu.
- Other AI assistants can connect through the Model Context Protocol. They can prepare a change and never approve one.

## For teams

- Divisions, teams, guests, ready-made roles and your own.
- Sign-in with a password and a code, or with single sign-on. An administrator sets it up and tests it on one page.
- Teams do not see each other's work. On a server, the database checks this a second time.
- Whoever asks for a release, an exception or a privileged permission does not decide it alone.
- Legal hold, retention, a check for passwords and keys in texts, and a history that shows if it was changed.

## From plan to release

- Boards with your own states and fields, a backlog, dependencies, a calendar, and sync with Jira and Azure Boards.
- GitHub, GitLab and Azure Repos in one place, with an extension for Visual Studio Code.
- Security issues with owners and deadlines. A fix counts only when a new scan no longer finds the problem.
- Releases with approvals, freezes, test results and signed evidence.

## Where it runs

There are two editions of the same code:

- **Personal edition:** for one person, on Windows, macOS or Linux. It needs only Python.
- **Server edition:** for teams, with PostgreSQL, on Docker, Linux, Windows Server or Azure. With Docker, one script builds it, sets it up and starts it.

[How to start each one](/projects/convergence/#start)

## What it cannot do yet

- How often it understands a request depends on the model. A small model can stop halfway in a large one.
- OpenAI and single sign-on with Entra ID were tried with real accounts. The other connections were tested against simulated replies only.
- No independent security test has been done.
- The Azure files have not been tried in a real subscription.

[Known limitations](https://github.com/Astraforge-Labs/Astraforge-Convergence/blob/main/docs/launch/KNOWN_GAPS.md) lists the rest. The [changelog](https://github.com/Astraforge-Labs/Astraforge-Convergence/blob/main/CHANGELOG.md) has every change.
