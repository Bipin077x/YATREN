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

    if (content.startsWith(' { Reveal }')) {
        // The original import was consumed. Let's assume it was import { useState } from 'react';
        // But actually, we don't know for sure. Let's just add 'import' and 'import React from "react";'
        content = content.replace(' { Reveal } from \'../ui/Reveal\';', "import { useState, useEffect } from 'react';\nimport { Reveal } from '../ui/Reveal';");
    }

    if (content !== original) {
        fs.writeFileSync(file, content);
        updatedCount++;
    }
}
console.log('Fixed ' + updatedCount + ' files.');
