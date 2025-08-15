# Use Node base image
FROM node:20

# Create app directory
WORKDIR /app

# Copy package.json and install deps
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Copy .env if needed
# COPY .env .env

# Optional: build if you're using swc or tsc
# RUN npm run build

# Default command (could also run test/migrate here)
CMD ["npm", "run", "dev"]
