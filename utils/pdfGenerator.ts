export const generatePDF = async (elementId: string, fileName: string) => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id ${elementId} not found.`);
    return;
  }

  // Get the HTML content, but we need to inject the Tailwind styles and fonts.
  // The server will load tailwind CDN, but we should grab the innerHTML cleanly.
  
  // Clone element to prep for HTML extraction
  const clone = element.cloneNode(true) as HTMLElement;
  
  // Grab all styles from the current document
  const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
    .map(el => {
      // Re-write relative links to be absolute so Puppeteer catches them
      if (el.tagName.toLowerCase() === 'link') {
        const linkEl = el as HTMLLinkElement;
        return `<link rel="stylesheet" href="${linkEl.href}">`;
      }
      return el.outerHTML;
    })
    .join('\n');
  
  // Create a wrapper
  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
        <!-- Also load other required fonts depending on the template, e.g. Merriweather -->
        <link href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700;1,900&display=swap" rel="stylesheet">
        ${styles}
        <style>
          @page {
            margin: 15mm 0 0 0;
          }
          @page :first {
            margin-top: 0;
          }
          body { font-family: 'Inter', sans-serif; background: white; margin: 0; padding: 0; }
          .font-serif { font-family: 'Merriweather', serif; }
        </style>
      </head>
      <body>
        <div class="a4-screen-sized bg-white overflow-hidden" style="width: 210mm;">
          ${clone.innerHTML}
        </div>
      </body>
    </html>
  `;

  try {
    const response = await fetch('/api/generate-pdf', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        html: htmlContent,
        format: 'A4',
      }),
    });

    if (!response.ok) {
      throw new Error('PDF generation failed on server');
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  } catch (error) {
    console.error("PDF generation failed:", error);
    alert("Failed to generate PDF automatically.");
  }
};