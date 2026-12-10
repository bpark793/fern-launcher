function doGet() {
  return HtmlService.createHtmlOutput(`
    <!doctype html>
    <html lang="en">
    <meta charset="utf-8">
    <base target="_blank">
    <style>
      * { box-sizing: border-box }
      body { margin: 0; min-height: 100vh; display: grid; grid-template-rows: auto 1fr; color: #142920; background: #f4f7f6; font: 16px/1.5 system-ui, sans-serif }
      header { display: flex; justify-content: space-between; flex-wrap: wrap; align-items: center; gap: .75rem; padding: .6rem 1rem; border-bottom: 1px solid #c8d8cf }
      h1 { font-size: 1rem; margin: 0 }
      a { color: #155f42; font-weight: 600 }
      iframe { display: block; width: 100%; min-height: 38rem; height: 100%; border: 0; background: #fff }
    </style>
    <header>
      <h1>Fern launcher</h1>
      <a href="https://bpark793.github.io/fern-launcher/" rel="noopener noreferrer">Open GitHub page</a>
    </header>
    <iframe title="Fern GitHub page" src="https://bpark793.github.io/fern-launcher/" referrerpolicy="no-referrer"></iframe>
    </html>
  `).setTitle('Fern launcher').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
