#!/bin/bash

echo "🔒 Démarrage de l'application Liens Logement Genève (HTTPS)..."
echo "📂 Répertoire de travail: $(pwd)"

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js pour continuer."
    exit 1
fi

# Aller dans le dossier backend
cd backend

# Vérifier si les dépendances sont installées
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
fi

echo "🔒 Démarrage du serveur HTTPS..."
echo "🌐 L'application sera disponible sur: https://localhost:3443"
echo "⚠️  Safari vous demandera d'accepter le certificat auto-signé"
echo "⏹️  Appuyez sur Ctrl+C pour arrêter le serveur"
echo ""

# Démarrer le serveur HTTPS
node https-server.js