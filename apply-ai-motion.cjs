const fs = require('fs');
const path = require('path');

const targetFiles = [
    'src/components/planner/AiPlannerPage.tsx',
    'src/components/admin-ai/AdminAiWorkspace.tsx'
];

let updatedCount = 0;

for (const relPath of targetFiles) {
    const file = path.join('D:/YATREN', relPath);
    if (!fs.existsSync(file)) continue;

    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Check if Reveal is imported
    if (!content.includes('import { Reveal }')) {
        content = content.replace(/(import .*? from .*?\n)/, " { Reveal } from '../ui/Reveal';\n");
    }

    // Add Reveal to generating step
    if (content.includes("currentStep === 'generating'")) {
        content = content.replace(
            /<div className="max-w-2xl mx-auto text-center py-20 animate-in fade-in duration-500">/,
            '<Reveal animation="scale-up" duration={1200} className="max-w-2xl mx-auto text-center py-20">'
        );
        content = content.replace(
            /<div>Finding eco-stays...<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*\)\}/,
            '<div>Finding eco-stays...</div>\n                </div>\n              </div>\n            </Reveal>\n          )}'
        );
    }
    
    // Admin AI workspace
    if (file.includes('AdminAiWorkspace')) {
       // Just add standard classes for simplicity
       let classRegex = /className="([^"]*?bg-white[^"]*?rounded-[^"]*?shadow-[^"]*?)"/g;
       content = content.replace(classRegex, (match, classes) => {
           if (!classes.includes('hover:-translate-y-1')) {
                return 'className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ' + classes + '"';
           }
           return match;
       });
    }

    if (content !== original) {
        fs.writeFileSync(file, content);
        updatedCount++;
    }
}
console.log('Updated ' + updatedCount + ' files.');
