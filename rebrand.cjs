const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.resolve(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      if (!file.includes('node_modules') && !file.includes('.git') && !file.includes('dist') && !file.includes('build')) {
        results = results.concat(walk(file));
      }
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.html') || file.endsWith('.md')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('d:/YATREN');
let modifiedCount = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  // Replace case variations but EXCLUDE URLs/Technical Identifiers if possible.
  // Actually, standard "Jharkhand Explorer" in text:
  content = content.replace(/Jharkhand Explorer/g, 'YATREN');
  content = content.replace(/JHARKHAND EXPLORER/g, 'YATREN');
  content = content.replace(/Jharkhand explorer/g, 'YATREN');
  content = content.replace(/jharkhand explorer/gi, 'YATREN');
  
  if (content !== originalContent) {
    fs.writeFileSync(file, content, 'utf8');
    modifiedCount++;
    console.log(`Updated: ${file}`);
  }
});

console.log(`\nTotal files modified: ${modifiedCount}`);
