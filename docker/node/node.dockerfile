# Многоступенчатая сборка
FROM node:20-alpine AS development

WORKDIR /app

RUN npm install -g @nestjs/cli

# Копируем package.json и устанавливаем зависимости
COPY package*.json ./
RUN npm install --verbose

# Копируем исходники
COPY . .

# Команда для разработки
CMD ["npm", "run", "start:dev"]

# Продакшн стадия
FROM node:20-alpine AS production

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production --verbose

COPY . .
COPY --from=development /app/dist ./dist

CMD ["node", "dist/main"]
