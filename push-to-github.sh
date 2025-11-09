#!/bin/bash
# Quick script to push to GitHub

echo "🚀 Pushing Earth Mining Analyzer to GitHub..."
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
    git branch -M main
fi

# Add files
echo "📦 Adding files..."
git add .

# Show what will be committed
echo ""
echo "Files to be committed:"
git status --short

echo ""
read -p "Continue with commit? (y/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    # Commit
    echo "💾 Committing..."
    git commit -m "Initial commit: Earth Mining Analyzer"
    
    # Check if remote exists
    if ! git remote | grep -q origin; then
        echo ""
        echo "⚠️  No remote repository set up yet."
        echo "Run this command to add your GitHub repository:"
        echo "  git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
        echo ""
        echo "Then run: git push -u origin main"
    else
        echo "🚀 Pushing to GitHub..."
        git push -u origin main
        echo ""
        echo "✅ Done! Your code is on GitHub."
    fi
else
    echo "❌ Cancelled."
fi
