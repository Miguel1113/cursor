@echo off
setlocal
title Portal Futbol Colombiano

cd /d "%~dp0"

echo ==========================================
echo   Portal Futbol Colombiano - Inicio rapido
echo ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js no esta instalado.
  echo         Descargalo desde https://nodejs.org ^(version LTS^) y vuelve a ejecutar este archivo.
  echo.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm no esta disponible. Reinstala Node.js desde https://nodejs.org
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Primera ejecucion: instalando dependencias. Puede tardar un par de minutos...
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo [ERROR] Fallo la instalacion de dependencias. Revisa tu conexion a internet.
    echo.
    pause
    exit /b 1
  )
)

echo Abriendo el portal en http://localhost:5173
echo Para detener el servidor, cierra esta ventana o presiona Ctrl+C.
echo.

start "" cmd /c "timeout /t 4 /nobreak >nul & start http://localhost:5173"

call npm run dev

echo.
echo El servidor se detuvo.
pause
