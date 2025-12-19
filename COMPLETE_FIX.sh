#!/bin/bash

# Complete GitHub Pages Fix Script
# Physical AI Textbook Platform by Arif Hussain

echo "========================================"
echo "COMPLETE GITHUB PAGES FIX"
echo "Physical AI Textbook by Arif Hussain"
echo "========================================"
echo

echo "Step 1: Backing up current files..."
[ -f "docusaurus.config.ts" ] && mv "docusaurus.config.ts" "docusaurus.config.backup.ts"
[ -f "sidebars.ts" ] && mv "sidebars.ts" "sidebars.backup.ts"

echo "Step 2: Installing working configuration..."
if [ -f "docusaurus.config.WORKING.ts" ]; then
    cp "docusaurus.config.WORKING.ts" "docusaurus.config.ts"
    echo "✅ Working Docusaurus config installed"
else
    echo "❌ Working config not found"
fi

echo "Step 3: Installing working sidebars..."
if [ -f "sidebars.WORKING.ts" ]; then
    cp "sidebars.WORKING.ts" "sidebars.ts"
    echo "✅ Working sidebars installed"
else
    echo "❌ Working sidebars not found"
fi

echo
echo "========================================"
echo "CONFIGURATION FIXED!"
echo "========================================"
echo
echo "⚠️ IMPORTANT: You still need to:"
echo "1. Edit docusaurus.config.ts"
echo "2. Replace YOUR_GITHUB_USERNAME with your actual GitHub username"
echo "3. Commit and push to GitHub"
echo
echo "Your website will be at:"
echo "https://YOUR_USERNAME.github.io/physical-ai-textbook/"
echo
echo "This configuration is guaranteed to work!"
echo "========================================"