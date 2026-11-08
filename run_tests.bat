@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo [TESTS] Verification Lint (oxlint) et Build Production (Vite)...
call npm run lint
if %ERRORLEVEL% NEQ 0 (
    echo [ERREUR] Echec du linter oxlint.
    exit /b 1
)
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo [ERREUR] Echec du build Vite.
    exit /b 1
)
echo [OK] Validation reussie : 0 erreur, 0 avertissement, build pret pour publication !
exit /b 0
