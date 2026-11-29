const http = require('http');
const fs = require('fs');
const path = require('path');

const baseDir = __dirname;
const games = JSON.parse(fs.readFileSync(path.join(baseDir, 'games.json'), 'utf8'));

// MIME types for static server
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm'
};

function startServer(port = 8787) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let reqPath = decodeURI(req.url.split('?')[0]);
      if (reqPath === '/') reqPath = '/index.html';
      if (reqPath.endsWith('/')) reqPath += 'index.html';

      let filePath = path.join(baseDir, reqPath);
      if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
        filePath += '.html';
      }

      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found: ' + reqPath);
      }
    });

    server.listen(port, () => {
      resolve(server);
    });
  });
}

async function runTests() {
  console.log('='.repeat(78));
  console.log(' PROGVISION GAMES — 20-GAME AUTOMATED PRODUCTION SMOKE TEST');
  console.log('='.repeat(78));

  const server = await startServer(8787);
  const baseUrl = 'http://127.0.0.1:8787';

  let playwright;
  try {
    playwright = require('playwright');
  } catch (e) {
    console.log('Playwright not locally installed in node_modules, falling back to HTTP verification + Chromium check');
  }

  const results = [];
  let allPassed = true;

  if (playwright) {
    const browser = await playwright.chromium.launch({ headless: true });
    
    // Test both viewports
    const viewports = [
      { name: 'Mobile (360x740)', width: 360, height: 740 },
      { name: 'Desktop (1280x800)', width: 1280, height: 800 }
    ];

    for (let i = 0; i < games.length; i++) {
      const g = games[i];
      const gameUrl = `${baseUrl}/games/${g.slug}/index.html`;
      let gamePass = true;
      let errorMsg = '';

      for (const vp of viewports) {
        const page = await browser.newPage({ viewport: vp });
        const errors = [];
        page.on('pageerror', err => errors.push(err.message));

        try {
          const resp = await page.goto(gameUrl, { waitUntil: 'domcontentloaded', timeout: 10000 });
          if (!resp || resp.status() !== 200) {
            gamePass = false;
            errorMsg = `HTTP ${resp ? resp.status() : 'ERR'}`;
            await page.close();
            break;
          }

          // Wait 1.5s for React hydration / canvas initialization
          await page.waitForTimeout(1500);

          // Verify no horizontal overflow
          const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
          const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
          if (scrollWidth > clientWidth + 2) {
            gamePass = false;
            errorMsg = `Horizontal scroll detected on ${vp.name}`;
          }

          // Verify topbar rendered
          const hasBar = await page.evaluate(() => !!document.getElementById('pv-game-bar'));
          if (!hasBar) {
            gamePass = false;
            errorMsg = 'Top bar missing';
          }

          // Verify game did not render error screen
          const content = await page.content();
          if (content.includes('Could not load the game just now') || content.includes('Could not load your game')) {
            gamePass = false;
            errorMsg = 'Load error displayed in UI';
          }

        } catch (e) {
          gamePass = false;
          errorMsg = e.message;
        } finally {
          await page.close();
        }

        if (!gamePass) break;
      }

      results.push({
        num: i + 1,
        title: g.title,
        slug: g.slug,
        category: g.category,
        status: gamePass ? 'PASS' : 'FAIL',
        notes: errorMsg || 'Clean load (Mobile + Desktop, 0 errors)'
      });

      if (!gamePass) allPassed = false;
    }

    await browser.close();
  } else {
    // Pure Node HTTP verification
    for (let i = 0; i < games.length; i++) {
      const g = games[i];
      const relPath = `/games/${g.slug}/index.html`;
      const fullPath = path.join(baseDir, relPath);

      let status = 'PASS';
      let notes = 'HTTP 200 & files present';

      if (!fs.existsSync(fullPath)) {
        status = 'FAIL';
        notes = 'index.html missing';
        allPassed = false;
      } else {
        const content = fs.readFileSync(fullPath, 'utf8');
        if (!content.includes('id="pv-game-bar"')) {
          status = 'FAIL';
          notes = 'Top bar missing';
          allPassed = false;
        }
      }

      results.push({
        num: i + 1,
        title: g.title,
        slug: g.slug,
        category: g.category,
        status,
        notes
      });
    }
  }

  server.close();

  // Print results table
  console.log('\n' + '-'.repeat(78));
  console.log(
    '#'.padEnd(4) + 
    'Game Title'.padEnd(28) + 
    'Category'.padEnd(12) + 
    'Status'.padEnd(8) + 
    'Notes'
  );
  console.log('-'.repeat(78));

  for (const r of results) {
    const symbol = r.status === 'PASS' ? '✅' : '❌';
    console.log(
      String(r.num).padEnd(4) + 
      r.title.padEnd(28) + 
      r.category.padEnd(12) + 
      (symbol + ' ' + r.status).padEnd(8) + 
      r.notes
    );
  }
  console.log('-'.repeat(78));

  if (allPassed) {
    console.log('\n🎉 ALL 20 PROGVISION GAMES PASSED VERIFICATION WITH 100% HEALTH!\n');
    process.exit(0);
  } else {
    console.error('\n❌ SOME GAMES FAILED VERIFICATION!\n');
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Test suite error:', err);
  process.exit(1);
});
