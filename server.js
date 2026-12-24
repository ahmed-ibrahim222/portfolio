// Local preview server. Exposes only the portfolio's public files.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = new Map([
  ['index.html', 'text/html'], ['style.css', 'text/css'],
  ['mark.svg', 'image/svg+xml'], ['scene.js', 'text/javascript'],
  ['portfolio.js', 'text/javascript'],
  ['assets/library-books.png', 'image/png'],
  ['assets/library-author.png', 'image/png'],
  ['assets/library-publisher.png', 'image/png'],
  ['assets/library-menu.png', 'image/png'],
  ['assets/yanfaa.pdf', 'application/pdf'],
  ['assets/yanfaa.png', 'image/png'],
  ...['nova', 'healthplus', 'kindo', 'nova-mobile', 'healthplus-mobile',
      'kindo-mobile', 'enactus'].map(name => ['assets/'+name+'.webp','image/webp'])
]);
const port = Number(process.env.PORT || 4173);
http.createServer((req, res) => {
  let name = req.url.split('?')[0].slice(1) || 'index.html';
  if (!files.has(name)) return res.writeHead(404).end();
  fs.readFile(path.join(__dirname, name), (error, data) => {
    if (error) return res.writeHead(404).end();
    const mime = files.get(name);
    res.writeHead(200, {'Content-Type': mime.startsWith('text/') ? mime+'; charset=utf-8' : mime, 'Cache-Control': 'no-cache'});
    res.end(data);
  });
}).listen(port, '127.0.0.1', () => console.log('Portfolio at http://127.0.0.1:'+port));
