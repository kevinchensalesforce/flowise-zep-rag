@echo off
echo 🚀 Setting up GitHub repository...

git init
git add .
git commit -m "Initial commit: Flowise + Zep RAG system"

echo.
echo 📋 Next steps:
echo 1. Create repo at: https://github.com/new
echo 2. Copy this command:
echo.
echo git remote add origin https://github.com/YOUR_USERNAME/flowise-zep-rag.git
echo git branch -M main
echo git push -u origin main
echo.
echo ✅ Ready to push to GitHub!
pause