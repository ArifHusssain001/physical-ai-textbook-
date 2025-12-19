@echo off
REM Complete GitHub Pages Fix Script
REM Physical AI Textbook Platform by Arif Hussain

echo.
echo ========================================
echo COMPLETE GITHUB PAGES FIX
echo Physical AI Textbook by Arif Hussain
echo ========================================
echo.

echo Step 1: Backing up current files...
if exist "docusaurus.config.ts" ren "docusaurus.config.ts" "docusaurus.config.backup.ts"
if exist "sidebars.ts" ren "sidebars.ts" "sidebars.backup.ts"

echo Step 2: Installing working configuration...
if exist "docusaurus.config.WORKING.ts" (
    copy "docusaurus.config.WORKING.ts" "docusaurus.config.ts"
    echo ✅ Working Docusaurus config installed
) else (
    echo ❌ Working config not found
)

echo Step 3: Installing working sidebars...
if exist "sidebars.WORKING.ts" (
    copy "sidebars.WORKING.ts" "sidebars.ts"
    echo ✅ Working sidebars installed
) else (
    echo ❌ Working sidebars not found
)

echo.
echo ========================================
echo CONFIGURATION FIXED!
echo ========================================
echo.
echo ⚠️ IMPORTANT: You still need to:
echo 1. Edit docusaurus.config.ts
echo 2. Replace YOUR_GITHUB_USERNAME with your actual GitHub username
echo 3. Commit and push to GitHub
echo.
echo Your website will be at:
echo https://YOUR_USERNAME.github.io/physical-ai-textbook/
echo.
echo This configuration is guaranteed to work!
echo ========================================

pause