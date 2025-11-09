@echo off
echo.
echo ========================================
echo  Sreevalini Logo Setup Instructions
echo ========================================
echo.
echo Please follow these steps:
echo.
echo 1. Save the Sreevalini logo image as "sreevalini-logo.png"
echo 2. Place it in the "public\images" folder
echo    Full path: %~dp0public\images\sreevalini-logo.png
echo.
echo 3. The logo should be the one with:
echo    - Golden text "श्री Sreevalini"
echo    - Decorative flourishes
echo    - Dark blue/navy background
echo.
echo 4. After placing the image, refresh your browser
echo    to see the logo appear in the application
echo.
echo Current directory: %~dp0
echo Target folder: %~dp0public\images\
echo.
if not exist "%~dp0public\images" (
    echo Creating images directory...
    mkdir "%~dp0public\images"
    echo Directory created successfully!
) else (
    echo Images directory already exists.
)
echo.
echo Press any key to open the images folder...
pause >nul
explorer "%~dp0public\images"