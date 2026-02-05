@echo off
chcp 65001 > nul
title GESTIÓN DE PRODUCTO - PRUEBAS Y MONITOREO
setlocal enabledelayedexpansion

echo.
echo ===============================================
echo    Herramienta de Pruebas y Monitoreo
echo    Sistema de Gestión de Productos
echo ===============================================
echo.

:menu
echo.
echo OPCIONES:
echo.
echo 1 - Ejecutar TODAS las pruebas unitarias
echo 2 - Pruebas Frontend únicamente
echo 3 - Pruebas Backend únicamente
echo 4 - Prueba de Carga (k6) - Básica
echo 5 - Prueba de Estrés (k6) - Avanzada
echo 6 - Ver Health Check
echo 7 - Abrir Dashboard de Monitoreo
echo 8 - Limpiar cache (node_modules)
echo 9 - Salir
echo.

set /p opcion="Selecciona una opción (1-9): "

if "%opcion%"=="1" goto todas
if "%opcion%"=="2" goto frontend
if "%opcion%"=="3" goto backend
if "%opcion%"=="4" goto loadtest
if "%opcion%"=="5" goto stresstest
if "%opcion%"=="6" goto health
if "%opcion%"=="7" goto dashboard
if "%opcion%"=="8" goto limpiar
if "%opcion%"=="9" goto salir
echo Opción no válida
goto menu

:todas
echo.
echo ========================================
echo Ejecutando TODAS las pruebas...
echo ========================================

echo.
echo --- PRUEBAS FRONTEND ---
cd frontend-bootstrap
if not exist node_modules npm install > nul
npm test

echo.
echo --- PRUEBAS BACKEND ---
cd ..\Backend
if not exist node_modules npm install > nul
npm test

echo.
echo ✓ Todas las pruebas completadas
pause
goto menu

:frontend
echo.
echo ========================================
echo Ejecutando pruebas FRONTEND...
echo ========================================
cd frontend-bootstrap
if not exist node_modules npm install > nul
npm test
pause
goto menu

:backend
echo.
echo ========================================
echo Ejecutando pruebas BACKEND...
echo ========================================
cd Backend
if not exist node_modules npm install > nul
npm test
pause
goto menu

:loadtest
echo.
echo ========================================
echo Iniciando Prueba de Carga (k6)...
echo ========================================
echo.
echo IMPORTANTE: 
echo - Asegúrate que el backend esté corriendo en puerto 3000
echo - Presiona ENTER para continuar...
pause

echo.
k6 run Backend\tests-carga\load-test.js
echo.
echo ✓ Prueba de carga completada
pause
goto menu

:stresstest
echo.
echo ========================================
echo Iniciando Prueba de Estrés (k6)...
echo ========================================
echo.
echo IMPORTANTE:
echo - Asegúrate que el backend esté corriendo en puerto 3000
echo - Esta prueba dura ~16 minutos
echo - Presiona ENTER para continuar...
pause

echo.
k6 run Backend\tests-carga\stress-test.js
echo.
echo ✓ Prueba de estrés completada
pause
goto menu

:health
echo.
echo ========================================
echo Verificando Health Check...
echo ========================================
echo.
echo URL: http://localhost:3000/health
echo.
start http://localhost:3000/health
echo.
echo ✓ Abierto en navegador
pause
goto menu

:dashboard
echo.
echo ========================================
echo Abriendo Dashboard de Monitoreo...
echo ========================================
echo.
echo URL: http://localhost:8000/dashboard.html
echo.
start http://localhost:8000/dashboard.html
echo.
echo ✓ Dashboard abierto
pause
goto menu

:limpiar
echo.
echo ========================================
echo Limpiando cache...
echo ========================================
echo.
echo Eliminando node_modules del Frontend...
rmdir /s /q frontend-bootstrap\node_modules 2>nul
del frontend-bootstrap\package-lock.json 2>nul
echo ✓ Frontend limpio

echo.
echo Eliminando node_modules del Backend...
rmdir /s /q Backend\node_modules 2>nul
del Backend\package-lock.json 2>nul
echo ✓ Backend limpio

echo.
echo ✓ Cache limpiado completamente
pause
goto menu

:salir
echo.
echo ¡Hasta luego!
echo.
exit /b
