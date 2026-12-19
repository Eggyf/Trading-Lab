<# 
.SYNOPSIS
    Inicia Trading Lab en modo desarrollo con configuración óptima

.DESCRIPTION
    Script para levantar el servidor de desarrollo de Next.js con:
    - Verificación de dependencias
    - Variables de entorno
    - Puerto configurable
    - Limpieza de cache opcional

.PARAMETER Port
    Puerto para el servidor (default: 3000)

.PARAMETER Clean
    Limpia cache de Next.js antes de iniciar

.PARAMETER Install
    Ejecuta npm install antes de iniciar

.EXAMPLE
    .\dev.ps1
    .\dev.ps1 -Port 3001
    .\dev.ps1 -Clean -Install
#>

param(
    [int]$Port = 3000,
    [switch]$Clean,
    [switch]$Install
)

$projectPath = "C:\My way\code\eggyfh-invest-lab\trading-lab"
Set-Location $projectPath

Write-Host "🚀 Trading Lab - Iniciando servidor de desarrollo" -ForegroundColor Cyan
Write-Host "📁 Directorio: $projectPath" -ForegroundColor Gray

# Verificar .env.local
if (-not (Test-Path ".env.local")) {
    Write-Host "⚠️  No existe .env.local - Copiando desde .env.example" -ForegroundColor Yellow
    Copy-Item ".env.example" ".env.local" -Force
    Write-Host "📝 Edita .env.local con tus credenciales de Supabase" -ForegroundColor Yellow
}

# Limpiar cache si se solicita
if ($Clean) {
    Write-Host "🧹 Limpiando cache de Next.js..." -ForegroundColor Yellow
    if (Test-Path ".next") { Remove-Item ".next" -Recurse -Force }
    if (Test-Path "node_modules/.cache") { Remove-Item "node_modules/.cache" -Recurse -Force }
    Write-Host "✅ Cache limpiado" -ForegroundColor Green
}

# Instalar dependencias si se solicita
if ($Install) {
    Write-Host "📦 Instalando dependencias..." -ForegroundColor Yellow
    npm install --legacy-peer-deps
    Write-Host "✅ Dependencias instaladas" -ForegroundColor Green
}

# Verificar node_modules
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 node_modules no encontrado - Instalando..." -ForegroundColor Yellow
    npm install --legacy-peer-deps
}

Write-Host "`n🌐 Servidor disponible en:" -ForegroundColor Cyan
Write-Host "   Local:    http://localhost:$Port" -ForegroundColor Green
Write-Host "   Network:  http://$(hostname -I | Select-Object -First 1).Trim():$Port" -ForegroundColor Green
Write-Host "`n📋 Páginas principales:" -ForegroundColor Cyan
Write-Host "   • Landing:     http://localhost:$Port/" -ForegroundColor Gray
echo "   • Login:       http://localhost:$Port/login"
echo "   • Register:    http://localhost:$Port/register"
echo "   • Dashboard:   http://localhost:$Port/dashboard"
echo "   • Screeners:   http://localhost:$Port/dashboard/screeners/builder"
echo "   • Watchlist:   http://localhost:$Port/dashboard/watchlist"
echo "   • Journal:     http://localhost:$Port/dashboard/journal"
echo "   • Blog:        http://localhost:$Port/blog"
Write-Host "`n⏹️  Presiona Ctrl+C para detener" -ForegroundColor Gray

# Iniciar servidor
$env:PORT = $Port.ToString()
npm run dev