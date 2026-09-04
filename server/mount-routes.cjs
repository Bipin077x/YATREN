const fs = require('fs');
const path = require('path');

const domains = [
  'user', 'destination', 'experience', 'ecostay', 'listing', 
  'product', 'marketplace', 'cart', 'booking', 'order', 
  'payment', 'ai', 'notification', 'gis', 'search'
];

let appTsPath = path.join('d:', 'YATREN', 'server', 'src', 'app.ts');
let content = fs.readFileSync(appTsPath, 'utf8');

// Generate imports
let imports = domains.map(d => `import ${d}Routes from './routes/${d}.routes';`).join('\n');

// Generate mounts
let mounts = domains.map(d => `app.use('/api/v1/${d}s', ${d}Routes);`).join('\n');

content = content.replace("app.use('/api/v1/auth', authRoutes);", `app.use('/api/v1/auth', authRoutes);\n${imports}\n${mounts}\n`);

fs.writeFileSync(appTsPath, content);
console.log('Routes mounted.');
