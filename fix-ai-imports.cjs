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

    if (content.startsWith(' { Reveal }')) {
        content = content.replace(' { Reveal } from \'../ui/Reveal\';\n', "import { useState, useEffect } from 'react';\nimport { Reveal } from '../ui/Reveal';\n");
    }

    if (content !== original) {
        fs.writeFileSync(file, content);
        updatedCount++;
    }
}
console.log('Fixed ' + updatedCount + ' files.');
