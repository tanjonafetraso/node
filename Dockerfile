# 1. Image Node officielle
FROM node:20-alpine

# 2. Créer dossier de l'application
WORKDIR /usr/src/app

# 3. Copier package.json + package-lock.json
COPY package*.json ./

# 4. Installer les dépendances
RUN npm install --legacy-peer-deps

# 5. Copier le reste des fichiers
COPY . .

# 6. Builder le projet (TypeScript → JS)
RUN npm run build

# 7. Exposer le port (celui utilisé par NestJS)
EXPOSE 3000

# 8. Commande pour démarrer l'application
CMD ["node", "dist/main"]
