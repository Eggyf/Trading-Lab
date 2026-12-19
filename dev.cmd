@echo off
chcp 65001 >nul
title Trading Lab - Development Server

cd /d "C:\My way\code\eggyfh-invest-lab\trading-lab"

echo 🚀 Trading Lab - Iniciando servidor de desarrollo
echo 📁 Directorio: %CD%

REM Verificar Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js NO encontrado en PATH
    echo 💡 Instala Node.js desde https://nodejs.org
    echo 💡 O abre "Node.js command prompt" desde el menu Inicio
    pause
    exit /b 1
)

where npm >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm NO encontrado
    pause
    exit /b 1
)

echo ✅ Node.js: %~$(PATH:node.exe)
echo ✅ npm: %~$(PATH:npm.cmd)

REM Verificar .env.local
if not exist ".env.local" (
    echo ⚠️  No existe .env.local - Copiando desde .env.example
    copy ".env.example" ".env.local" >nul
    echo 📝 Edita .env.local con tus credenciales de Supabase
)

echo.
echo 🌐 Servidor disponible en:
echo    Local:    http://localhost:3000
echo    Network:  http://%COMPUTERNAME%.local:3000
echo.
echo 📋 Páginas principales:
echo    • Landing:     http://localhost:3000/
echo    • Login:       http://localhost:3000/login
echo    • Register:    http://localhost:3000/register
echo    • Dashboard:   http://localhost:3000/dashboard
echo    • Screeners:   http://localhost:3000/dashboard/screeners/builder
echo    • Watchlist:   http://localhost:3000/dashboard/watchlist
echo    • Journal:     http://localhost:3000/dashboard/journal
echo    • Blog:        http://localhost:3000/blog
echo.
echo ⏹️  Presiona Ctrl+C para detener
echo.

npm run dev

REM Si llega aqui, hubo un error
echo.
echo ❌ El servidor se detuvo inesperadamente (codigo: %errorlevel%).
echo 💡 Posibles causas:
echo    - Faltan dependencias (ejecuta: npm install --legacy-peer-deps)
echo    - Puerto 3000 ocupado (cambia puerto en package.json)
echo    - Error en el codigo (revisa la consola arriba)
echo.
pause