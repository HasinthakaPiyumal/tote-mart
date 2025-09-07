@echo off
echo ===================================================
echo Tote-Mart Development Environment Setup
echo ===================================================

REM Check if .env file exists, create from example if not
if not exist .env (
    echo Creating .env file from .env.example...
    copy .env.example .env
    echo Please update the .env file with your actual configuration values.
) else (
    echo .env file already exists.
)

REM Install dependencies
echo Installing dependencies...
call npm install

REM Generate Prisma client
echo Generating Prisma client...
call npx prisma generate

REM Ask if user wants to seed the database
echo.
set /p seed="Do you want to seed the database with initial data? (Y/N): "
if /i "%seed%"=="Y" (
    echo Seeding database...
    call npm run seed
)

REM Start development server
echo.
set /p start="Do you want to start the development server now? (Y/N): "
if /i "%start%"=="Y" (
    echo Starting development server...
    call npm run dev
) else (
    echo.
    echo Setup complete! To start the development server later, run:
    echo npm run dev
)

echo.
echo Visit http://localhost:3000 in your browser.
echo.
