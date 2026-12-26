# GOLDIE ACADEMY

A standalone, responsive learning website for the 56-day / 8-week GOLDIE ACADEMY program.

## Curriculum

Each day includes:
- AI Mastery lesson (60 minutes)
- Cybersecurity lesson (60 minutes)
- Revision and notebook review (30 minutes)
- Practical exercise and knowledge check for each subject
- Sequential unlocking: complete both subject checks to unlock the next day

## Run locally

Open `index.html` in a modern browser. No build step or package installation is required.

## Student data

This first version stores the student profile, lesson notes, quiz results, and progress in the browser's localStorage on that device. It does not yet have server-side accounts or cross-device synchronization. Clearing browser storage or changing devices can remove or separate local progress.

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. The included workflow will publish the static website whenever changes are pushed to `main`.
4. The website URL will be: https://abuty-byte.github.io/Goldie-Academy-/

## Project structure

- `index.html` — complete standalone website, styles, curriculum data, and browser-side learning experience.
- `.github/workflows/deploy.yml` — GitHub Pages deployment workflow.
