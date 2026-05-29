# Étape 1 : Build de l'application avec Node.js
FROM node:20-alpine AS builder

WORKDIR /app

# Copie des fichiers de configuration
COPY package.json package-lock.json ./

# Installation propre des dépendances
RUN npm ci

# Copie du code source
COPY . .

# Définir la variable d'environnement pour l'URL de l'API (à adapter lors du déploiement)
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Build de l'application (génère le dossier /dist)
RUN npm run build

# Étape 2 : Serveur web Nginx léger pour la production
FROM nginx:alpine

# Supprimer la configuration Nginx par défaut
RUN rm /etc/nginx/conf.d/default.conf

# Ajouter notre configuration Nginx (pour gérer le React Router)
COPY nginx.conf /etc/nginx/conf.d/

# Copier les fichiers statiques générés depuis l'étape de build vers Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Exposer le port 80
EXPOSE 80

# Démarrer Nginx
CMD ["nginx", "-g", "daemon off;"]
