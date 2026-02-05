@echo off
echo.
echo ============================================
echo   GUÍA DE DESPLIEGUE EN VERCEL
echo ============================================
echo.
echo 1. Instala Vercel CLI (si no lo tienes):
echo    npm install -g vercel
echo.
echo 2. Auténtica en Vercel:
echo    vercel login
echo.
echo ============================================
echo   DESPLEGAR BACKEND
echo ============================================
cd Backend
echo.
echo Desplegando Backend...
call vercel
echo.
echo Configura las variables de entorno:
echo    vercel env add DB_HOST
echo    vercel env add DB_PORT
echo    vercel env add DB_NAME
echo    vercel env add DB_USER
echo    vercel env add DB_PASSWORD
echo    vercel env add NODE_ENV production
echo.
cd ..
echo.
echo ============================================
echo   DESPLEGAR FRONTEND
echo ============================================
cd frontend-bootstrap
echo.
echo Desplegando Frontend...
call vercel
echo.
cd ..
echo.
echo ============================================
echo   ¡DESPLIEGUE COMPLETADO!
echo ============================================
echo.
echo Próximos pasos:
echo 1. Verifica los logs en dashboard.vercel.com
echo 2. Prueba tu aplicación en las URLs asignadas
echo 3. Consulta GUIA_DESPLIEGUE_VERCEL.md para más info
echo.
pause
