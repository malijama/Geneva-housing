#!/bin/bash

echo "🍎 Démarrage de l'application pour Safari..."
echo "📂 Répertoire: $(pwd)"

# Arrêter les serveurs existants
pkill -f "node.*server.js" 2>/dev/null || true

# Aller dans le dossier backend
cd backend

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js requis. Installer avec: brew install node"
    exit 1
fi

echo "🚀 Démarrage du serveur compatible Safari..."
echo ""
echo "🌐 URL à ouvrir dans Safari :"
echo "   👉 http://127.0.0.1:8080"
echo ""
echo "📱 Pour tester l'API :"
echo "   👉 http://127.0.0.1:8080/api/status"
echo ""
echo "⏹️  Appuyez sur Ctrl+C pour arrêter"
echo "=================================="

# Démarrer le serveur
node safari-server.js