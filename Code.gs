function doGet() {
  return HtmlService.createHtmlOutput(`
    <!doctype html>
    <html lang="en">
    <meta charset="utf-8">
    <base target="_blank">
    <style>
      * { box-sizing: border-box }
      body { margin: 0; min-height: 100vh; display: grid; color: #142920; background: #f4f7f6; font: 16px/1.5 system-ui, sans-serif }
      iframe { display: block; width: 100%; min-height: 38rem; height: 100%; border: 0; background: #fff }
    </style>
    <iframe title="Fern GitHub page" src="https://bpark793.github.io/fern-launcher/" referrerpolicy="no-referrer"></iframe>
    </html>
  `).setTitle('Fern launcher').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
