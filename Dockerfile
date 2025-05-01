FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package.json ./

# Debug package.json content
RUN cat package.json

# Install dependencies with verbose logging
RUN npm cache clean --force && \
    npm install --legacy-peer-deps --no-fund --no-audit --verbose

# Copy the rest of the application
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build the application
RUN npm run build

# Expose the port
EXPOSE 3000

# Start the application
CMD ["node", "dist/app.js"]
