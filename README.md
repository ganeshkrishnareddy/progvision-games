# ProgVision Games — Instant-Play HTML5 Games Portfolio

Official web gaming portal for **Games by ProgVision Digital** (MSME-registered engineering studio, Andhra Pradesh, India).

- **Domain:** `https://progvision.online`
- **GitHub Repository:** `https://github.com/ganeshkrishnareddy/progvision-games`

---

## 🎮 The 20 HTML5 Games
All 20 games are self-contained, light, fast, and store state locally in the user's browser via `localStorage` with zero server dependencies:

| Game | Category | Slug | PhonePe Indus Appstore | Amazon Appstore |
| :--- | :--- | :--- | :--- | :--- |
| **Block Puzzle** | Puzzle | `/games/block-puzzle/` | Draft (In review) | [B0HSJT8BJJ](https://www.amazon.com/gp/product/B0HSJT8BJJ) |
| **Color Sort** | Puzzle | `/games/color-sort/` | [mgsrup3n](https://indusapp.store/mgsrup3n) | [B0HSJS6GG2](https://www.amazon.com/gp/product/B0HSJS6GG2) |
| **Memory Match** | Puzzle | `/games/memory-match/` | [qe7qckub](https://indusapp.store/qe7qckub) | Pending re-submission |
| **Merge Fruits** | Puzzle | `/games/merge-fruits/` | [lb1qs6ud](https://indusapp.store/lb1qs6ud) | [B0H964YLSV](https://www.amazon.com/gp/product/B0H964YLSV) |
| **Bubble Shooter** | Arcade | `/games/bubble-shooter/` | [huqn42xv](https://indusapp.store/huqn42xv) | [B0HSJS5KB1](https://www.amazon.com/gp/product/B0HSJS5KB1) |
| **Neon Runner** | Arcade | `/games/neon-runner/` | [wsu3ymj0](https://indusapp.store/wsu3ymj0) | Pending re-submission |
| **GK Quiz** | Quiz | `/games/gk-quiz/` | [htnjhj40](https://indusapp.store/htnjhj40) | [B0HLMFRK4Y](https://www.amazon.com/gp/product/B0HLMFRK4Y) |
| **Movie Quiz** | Quiz | `/games/movie-quiz/` | [1gn4stn9](https://indusapp.store/1gn4stn9) | [B0HSRXDZ2T](https://www.amazon.com/gp/product/B0HSRXDZ2T) |
| **Science Quiz** | Quiz | `/games/science-quiz/` | [v875u5xp](https://indusapp.store/v875u5xp) | [B0HSRSKLCT](https://www.amazon.com/gp/product/B0HSRSKLCT) |
| **Tech Quiz** | Quiz | `/games/tech-quiz/` | On Hold | [B0HSNMCZ1X](https://www.amazon.com/gp/product/B0HSNMCZ1X) |
| **Word Quiz** | Quiz | `/games/word-quiz/` | [jby7vg57](https://indusapp.store/jby7vg57) | [B0HSPMBMGL](https://www.amazon.com/gp/product/B0HSPMBMGL) |
| **Coding Puzzles** | Learning | `/games/coding-puzzles/` | [7lucfs9k](https://indusapp.store/7lucfs9k) | [B0H4ZZYDMF](https://www.amazon.com/gp/product/B0H4ZZYDMF) |
| **Math Adventure** | Learning | `/games/math-adventure/` | [vqq8azht](https://indusapp.store/vqq8azht) | [B0HSS1TZ9B](https://www.amazon.com/gp/product/B0HSS1TZ9B) |
| **Shape and Colour Learning** | Learning | `/games/shape-colour-learning/` | [k948x1hz](https://indusapp.store/k948x1hz) | [B0HRWYK6V4](https://www.amazon.com/gp/product/B0HRWYK6V4) |
| **Spelling Bee** | Learning | `/games/spelling-bee/` | [6hbheded](https://indusapp.store/6hbheded) | [B0HSRVSR87](https://www.amazon.com/gp/product/B0HSRVSR87) |
| **Bubble Wrap Pop** | Relax | `/games/bubble-wrap-pop/` | [o4z8kud8](https://indusapp.store/o4z8kud8) | [B0HNGX1V26](https://www.amazon.com/gp/product/B0HNGX1V26) |
| **Pop It Fidget** | Relax | `/games/pop-it-fidget/` | [hdut3rrb](https://indusapp.store/hdut3rrb) | [B0HPHX4GM9](https://www.amazon.com/gp/product/B0HPHX4GM9) |
| **Slime Simulator** | Relax | `/games/slime-simulator/` | [ontv6enx](https://indusapp.store/ontv6enx) | [B0HSJ3JZ95](https://www.amazon.com/gp/product/B0HSJ3JZ95) |
| **Smash Stress Balls** | Relax | `/games/smash-stress-balls/` | [irw4xleo](https://indusapp.store/irw4xleo) | [B0HSK5DP5K](https://www.amazon.com/gp/product/B0HSK5DP5K) |
| **Zen Sand Garden** | Relax | `/games/zen-sand-garden/` | [ekhr5wpg](https://indusapp.store/ekhr5wpg) | [B0HNKDG5GR](https://www.amazon.com/gp/product/B0HNKDG5GR) |

---

## 🚀 Running Locally

You can serve the static files with any standard static HTTP server:

```bash
# Using Node.js npx serve
npx serve .

# Or Python 3
python -m http.server 8080
```
Open `http://localhost:8080/` in your browser.

---

## 🧪 Automated Smoke Tests
To run automated verification across all 20 game URLs:

```bash
npm install
npm run test:games
```

This verifies that:
1. All 20 game entrypoints return HTTP 200.
2. Every game loads cleanly without unhandled exceptions or blank screens.
3. Outputs an automated pass/fail verification table.

---

## 🌐 Deployment
- **GitHub Pages:** Already configured and auto-deployed from the `main` branch.
- **Vercel:** Pre-configured with `vercel.json` (security headers & clean URLs). Run `vercel --prod`.
- **Firebase:** Pre-configured with `firebase.json`. Run `firebase deploy`.

---
© 2026 Games by ProgVision Digital. All rights reserved.
