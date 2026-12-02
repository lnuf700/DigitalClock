FROM node:20-alpine

WORKDIR /app

# Copy package.json first for better Docker layer caching
COPY package*.json ./

# Install dependencies
RUN npm install --omit=dev

# Copy the application code
COPY clock.js .

EXPOSE 3000

CMD ["npm", "start"]
