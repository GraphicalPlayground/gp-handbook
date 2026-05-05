import puppeteer from 'puppeteer';

(async () => {
  console.log('Launching headless browser...');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  // Assuming you run this against the Astro preview server
  const url = 'http://localhost:4321';
  console.log(`Navigating to ${url}...`);

  await page.goto(url, { waitUntil: 'networkidle0' });

  // Paged.js adds the .pagedjs_pages class to the body when pagination is complete
  console.log('Waiting for Paged.js to render pages...');
  await page.waitForSelector('.pagedjs_pages', { timeout: 30000 });

  console.log('Exporting PDF...');
  await page.pdf({
    path: 'graphical-playground-handbook.pdf',
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: false, // Paged.js handles headers/footers via CSS
    margin: { top: 0, right: 0, bottom: 0, left: 0 } // Let Paged.js handle margins
  });

  await browser.close();
  console.log('Done! PDF saved to graphical-playground-handbook.pdf');
})();
