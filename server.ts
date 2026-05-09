import express from 'express';
import { createServer as createViteServer } from 'vite';
import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' })); // Increase limit for big HTML payloads

  // API route for PDF generation
  app.post('/api/generate-pdf', async (req, res) => {
    try {
      const { html, format = 'A4', orientation = 'portrait' } = req.body;
      
      if (!html) {
        return res.status(400).json({ error: 'HTML content is required' });
      }

      // Launch headless browser
      const browser = await puppeteer.launch({
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
      const page = await browser.newPage();
      
      // Set the content
      await page.setContent(html, { waitUntil: ['load', 'networkidle0'] });
      
      // Generate PDF
      const pdf = await page.pdf({
        format: format as any,
        landscape: orientation === 'landscape',
        printBackground: true,
        preferCSSPageSize: true
      });

      await browser.close();

      res.contentType("application/pdf");
      res.send(Buffer.from(pdf));
    } catch (error) {
      console.error('PDF Generation Error:', error);
      res.status(500).json({ error: 'Failed to generate PDF' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
