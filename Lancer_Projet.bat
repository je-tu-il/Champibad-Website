@echo off
chcp 65001 >nul
title ChampiBAD - Site Officiel
cd /d "%~dp0"
if not exist node_modules (
    echo [*] Installation des dependances...
    call npm install
)
echo [*] Lancement du site local...
start http://localhost:5173
call npm run dev
