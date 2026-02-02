#!/bin/bash

# Quick GitHub Upload Script
# This script helps you upload your project to GitHub

echo "╔═══════════════════════════════════════════════════════╗"
echo "║        AI Portfolio Generator - GitHub Upload         ║"
echo "╚═══════════════════════════════════════════════════════╝"
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "❌ Error: Git not initialized. Run: git init"
    exit 1
fi

echo "✅ Git repository found"
echo ""

# Prompt for GitHub username
read -p "Enter your GitHub username: " USERNAME

# Prompt for repository name
read -p "Enter repository name [ai-portfolio-generator]: " REPO
REPO=${REPO:-ai-portfolio-generator}

echo ""
echo "Will connect to: https://github.com/$USERNAME/$REPO.git"
echo ""

# Check if remote already exists
if git remote | grep -q origin; then
    echo "⚠️  Remote 'origin' already exists"
    read -p "Remove and re-add? (y/n): " CONFIRM
    if [ "$CONFIRM" = "y" ]; then
        git remote remove origin
        echo "✅ Removed old remote"
    else
        echo "❌ Cancelled"
        exit 1
    fi
fi

# Add remote
echo "Adding GitHub remote..."
git remote add origin "https://github.com/$USERNAME/$REPO.git"

if [ $? -eq 0 ]; then
    echo "✅ Remote added successfully"
else
    echo "❌ Failed to add remote"
    exit 1
fi

echo ""
echo "═══════════════════════════════════════════════════════"
echo "Ready to push!"
echo ""
echo "Run this command:"
echo "  git push -u origin main"
echo ""
echo "When prompted for password, use your Personal Access Token"
echo "Create token at: https://github.com/settings/tokens"
echo "═══════════════════════════════════════════════════════"
