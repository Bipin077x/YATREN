const fs = require('fs');
const path = require('path');

const directory = 'src/components';

function getFiles(dir) {
    const files = fs.readdirSync(dir);
    let allFiles = [];
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (file.startsWith('admin-') || file === 'admin') {
                allFiles = allFiles.concat(getFiles(fullPath));
            }
        } else if (fullPath.endsWith('.tsx') && fullPath.includes('admin-')) {
            allFiles.push(fullPath);
        }
    }
    return allFiles;
}

const files = getFiles(directory);
let updatedCount = 0;

for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Apply staggered animation to main grid children (quick heuristic)
    let classRegex = /className="([^"]*?bg-white[^"]*?border-stone-200[^"]*?rounded-xl[^"]*?)"/g;
    content = content.replace(classRegex, (match, classes) => {
        if (!classes.includes('admin-card')) {
             return 'className="admin-card animate-admin-fade-in ' + classes + '"';
        }
        return match;
    });

    // Apply to standard buttons
    let btnRegex = /className="([^"]*?bg-\[#1a1c1e\][^"]*?text-white[^"]*?)"/g;
    content = content.replace(btnRegex, (match, classes) => {
        if (!classes.includes('admin-button')) {
             return 'className="admin-button ' + classes + '"';
        }
        return match;
    });
    
    // Apply to standard rows
    let rowRegex = /<tr className="([^"]*?hover:bg-stone-50[^"]*?)"/g;
    content = content.replace(rowRegex, (match, classes) => {
        if (!classes.includes('admin-row')) {
            // we remove hover:bg-stone-50 as admin-row handles it better
            let newClasses = classes.replace('hover:bg-stone-50', 'admin-row');
            return '<tr className="' + newClasses + '"';
        }
        return match;
    });

    if (content !== original) {
        fs.writeFileSync(file, content);
        updatedCount++;
    }
}
console.log('Updated ' + updatedCount + ' files.');
