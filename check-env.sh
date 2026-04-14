#!/bin/bash

echo "🔍 Checking Director's Workspace..."

# 1. Check Node.js
if node -v > /dev/null 2>&1; then
    echo "✅ Node.js is installed"
else
    echo "❌ Node.js is MISSING"
fi

# 2. Check Git
if git --version > /dev/null 2>&1; then
    echo "✅ Git is installed"
else
    echo "❌ Git is MISSING"
fi

# 3. Check for node_modules
if [ -d "node_modules" ]; then
    echo "✅ Dependencies (node_modules) are installed"
else
    echo "⚠️ node_modules missing. Run 'npm install'!"
fi

# 4. Check for package.json
if [ -f "package.json" ]; then
    echo "✅ package.json exists"
else
    echo "❌ package.json MISSING"
fi