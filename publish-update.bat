@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

echo =====================================================
echo   GUJCET 2027 Pro - Easy Mobile Update Publisher
echo =====================================================
echo.

where git >nul 2>nul
if errorlevel 1 (
  if exist "C:\Program Files\Git\cmd\git.exe" (
    set "PATH=%PATH%;C:\Program Files\Git\cmd"
  ) else (
    echo [ERROR] Git was not found on this PC.
    echo Please install Git from https://git-scm.com/download/win or upload this folder to GitHub in your browser.
    pause
    exit /b 1
  )
)

if not exist ".git" (
  echo [1/4] Setting up Git repository for the first time...
  git init -b main
)

git config user.name >nul 2>nul
if errorlevel 1 (
  set /p GITNAME="Enter your name (for GitHub history, e.g. Student): "
  if "!GITNAME!"=="" set "GITNAME=GUJCET User"
  git config user.name "!GITNAME!"
)

git config user.email >nul 2>nul
if errorlevel 1 (
  set /p GITEMAIL="Enter your GitHub email address: "
  if "!GITEMAIL!"=="" set "GITEMAIL=user@example.com"
  git config user.email "!GITEMAIL!"
)

git remote get-url origin >nul 2>nul
if errorlevel 1 (
  echo.
  echo Paste your empty GitHub repository URL below.
  echo Example: https://github.com/yourname/gujcet-2027-pro.git
  set /p REPOURL="GitHub Repo URL: "
  if "!REPOURL!"=="" (
    echo [Cancelled] No URL entered.
    pause
    exit /b 1
  )
  git remote add origin "!REPOURL!"
)

echo.
echo [2/4] Verifying app builds cleanly...
call npm run build
if errorlevel 1 (
  echo [ERROR] Build failed! Fix errors before publishing.
  pause
  exit /b 1
)

echo.
echo [3/4] Packaging latest changes...
git add -A
set "COMMITMSG=Update GUJCET 2027 Pro (%DATE% %TIME%)"
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "!COMMITMSG!"
) else (
  echo No new code changes detected; pushing existing commits...
)

echo.
echo [4/4] Uploading to GitHub (sign in in the browser popup if asked)...
git branch -M main
git push -u origin main
if errorlevel 1 (
  echo.
  echo [Notice] Push failed. Check your internet connection or GitHub sign-in and try again.
  pause
  exit /b 1
)

echo.
echo =====================================================
echo   SUCCESS! GitHub is now building your updated APK
echo   and updating your live mobile app (takes ~2 mins).
echo   On your phone, tap OK on the Update popup!
echo =====================================================
pause
