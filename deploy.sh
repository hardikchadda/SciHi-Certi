#!/bin/bash

# SciHi Certificate Website Deployment Script
# This script helps deploy your certificate website to GitHub Pages

echo "🚀 SciHi Certificate Website Deployment"
echo "======================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing git repository..."
    git init
    git branch -M main
else
    echo "✅ Git repository already initialized"
fi

# Add all files
echo "📦 Adding files to git..."
git add .

# Commit changes
echo "💾 Committing changes..."
read -p "Enter commit message (or press Enter for default): " commit_message
commit_message=${commit_message:-"Update SciHi Certificate Website"}
git commit -m "$commit_message"

# Check if remote exists
if ! git remote get-url origin &> /dev/null; then
    echo "🔗 Setting up GitHub remote..."
    read -p "Enter your GitHub username: " github_username
    read -p "Enter your repository name (e.g., scihi-certificates): " repo_name
    
    git_url="https://github.com/${github_username}/${repo_name}.git"
    git remote add origin "$git_url"
    echo "Remote added: $git_url"
else
    echo "✅ GitHub remote already configured"
fi

# Push to GitHub
echo "🚀 Pushing to GitHub..."
if git push -u origin main; then
    echo ""
    echo "🎉 SUCCESS! Your website has been deployed!"
    echo ""
    echo "📋 Next steps:"
    echo "1. Go to your GitHub repository"
    echo "2. Click on 'Settings' tab"
    echo "3. Scroll down to 'Pages' section"
    echo "4. Select 'Deploy from a branch'"
    echo "5. Choose 'main' branch and '/ (root)' folder"
    echo "6. Click 'Save'"
    echo ""
    echo "🌐 Your website will be available at:"
    remote_url=$(git remote get-url origin)
    username=$(echo "$remote_url" | sed 's/.*github\.com[:/]\([^/]*\)\/.*/\1/')
    repo=$(echo "$remote_url" | sed 's/.*\/\([^/]*\)\.git.*/\1/')
    echo "   https://${username}.github.io/${repo}/"
else
    echo "❌ Failed to push to GitHub"
    echo "Please check your GitHub credentials and try again"
    echo ""
    echo "Manual steps:"
    echo "1. Create a new repository on GitHub"
    echo "2. Copy the repository URL"
    echo "3. Run: git remote set-url origin YOUR_REPO_URL"
    echo "4. Run: git push -u origin main"
fi

echo ""
echo "📋 Important reminders:"
echo "• Make sure your Excel data is converted to certificates.json"
echo "• All Google Drive file IDs are now configured (✅ Done!)"
echo "• Certificate images should be publicly accessible on Google Drive"
echo ""
echo "🎯 Test your website locally first, then deploy!"