@echo off
echo Installing Node.js dependencies for Flowise...
npm install

echo.
echo Installing Python dependencies...
pip install zep-cloud python-dotenv

echo.
echo Setup complete! 
echo.
echo Next steps:
echo 1. Start Flowise: npx flowise start
echo 2. Go to http://localhost:3000 in your browser
echo    to access the Flowise UI    
echo 3. Import claude_simple_chatflow.json first to test basic functionality
echo 4. Set up Anthropic API credential in Flowise settings
echo 5. Then try claude_zep_chatflow.json for advanced Zep integration
echo.
pause