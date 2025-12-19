@echo off
REM GitHub Pages Configuration Fix Script
REM Physical AI Textbook Platform by Arif Hussain

echo.
echo ========================================
echo GitHub Pages Configuration Fix
echo Physical AI Textbook by Arif Hussain
echo ========================================
echo.

echo Step 1: Using simplified configuration...
if exist "docusaurus.config.simple.ts" (
    del "docusaurus.config.ts"
    ren "docusaurus.config.simple.ts" "docusaurus.config.ts"
    echo ✅ Docusaurus config updated
) else (
    echo ⚠️ Simplified config not found
)

echo.
echo Step 2: Using simplified sidebars...
if exist "sidebars.simple.ts" (
    del "sidebars.ts"
    ren "sidebars.simple.ts" "sidebars.ts"
    echo ✅ Sidebars config updated
) else (
    echo ⚠️ Simplified sidebars not found
)

echo.
echo Step 3: Configuration complete!
echo.
echo ⚠️ IMPORTANT: You still need to:
echo 1. Edit docusaurus.config.ts
echo 2. Replace YOUR_GITHUB_USERNAME with your actual GitHub username
echo 3. Commit and push the changes
echo.
echo Your website will be at:
echo https://YOUR_USERNAME.github.io/physical-ai-textbook/
echo.
echo ========================================
echo Fix completed! Update your username now.
echo ========================================

pause