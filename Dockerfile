# ---------- Stage 1: Build ----------
FROM node:18-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build


# ---------- Stage 2: Run ----------
FROM node:18-alpine
WORKDIR /app

# Install 'serve' globally so CMD can use it
RUN npm install -g serve

# Copy only the built output from the builder stage
COPY --from=builder /app/dist ./dist

EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
