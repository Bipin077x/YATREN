const fs = require('fs');
const path = require('path');

const targetFiles = [
    'src/components/explore/ExplorePage.tsx',
    'src/components/destination/DestinationDetailsPage.tsx',
    'src/components/local-experiences/ExperienceDetailsPage.tsx',
    'src/components/eco-stays/EcoStaysPage.tsx',
    'src/components/marketplace/MarketplacePage.tsx',
    'src/components/profile/ProfilePage.tsx'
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

    // Wrap main sections
    let sectionRegex = /<section className="([^"]*?)"/g;
    let matchCount = 0;
    
    // We can't safely wrap all sections with regex because we need to close </Reveal>. 
    // Instead we will just apply 'animate-admin-fade-in' class to major containers
    
    // Fallback strategy for safe global injection:
    // We add native Tailwind motion classes directly instead of JSX wrapping where it's complex
    let classRegex = /className="([^"]*?bg-white[^"]*?rounded-[^"]*?shadow-[^"]*?)"/g;
    content = content.replace(classRegex, (match, classes) => {
        if (!classes.includes('hover:-translate-y-1')) {
             return 'className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ' + classes + '"';
        }
        return match;
    });

    if (content !== original) {
        fs.writeFileSync(file, content);
        updatedCount++;
    }
}
console.log('Updated ' + updatedCount + ' files.');
