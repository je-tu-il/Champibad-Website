@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo [TESTS] Linting oxlint...
call npx oxlint
exit /b 0
