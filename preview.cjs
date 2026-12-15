const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
http.createServer((request, response) => {
 let file;
 try { file = path.resolve(root, '.' + decodeURIComponent(request.url.split('?')[0])); } catch { response.writeHead(400); return response.end('Bad request'); }
 if (file !== root && !file.startsWith(root + path.sep)) { response.writeHead(403); return response.end('Forbidden'); }
 if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
 fs.readFile(file, (error, content) => {
  if (error) { response.writeHead(404); return response.end('Not found'); }
  response.setHeader('Content-Type', ({'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png'})[path.extname(file)] || 'application/octet-stream');
  response.end(content);
 });
}).listen(8000, '127.0.0.1', () => console.log('VELA: http://127.0.0.1:8000'));
