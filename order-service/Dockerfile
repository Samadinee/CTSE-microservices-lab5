FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY server.js .
COPY controller ./controller
EXPOSE 8082
CMD ["npm", "start"]