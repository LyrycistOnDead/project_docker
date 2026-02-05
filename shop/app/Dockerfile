FROM node:18-alpine

WORKDIR /app

# Копируем ТОЛЬКО package файлы сначала (для лучшего кэширования)
COPY package*.json ./

# Устанавливаем зависимости (включая devDependencies для nodemon)
RUN npm install

# Теперь копируем все остальные файлы
COPY . .

# Создаем не-root пользователя
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

USER nodejs

EXPOSE 3000

CMD ["npm", "start"]