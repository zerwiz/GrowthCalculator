@echo off
echo Growth Simulator Development Server
echo ====================================
echo.

if not exist "node_modules" (
    echo Dependencies not found. Installing...
    echo.
    call npm install
    echo.
    echo Installation complete!
    echo.
)

echo Starting development server...
echo.
start "Vite Dev Server" cmd /k "npm run dev"
timeout /t 3 /nobreak >nul
echo Opening browser...
start http://localhost:5173
echo.
echo Development server is running!
echo Press any key to exit this window (server will continue running)...
pause >nul
