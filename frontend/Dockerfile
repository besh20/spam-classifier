# Build stage
FROM node:22 as build

WORKDIR /app
COPY package.json yarn.lock* package-lock.json* ./
RUN yarn install || npm install

COPY . .

# Accept build arg for API URL (before build)
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}

RUN yarn build || npm run build

# Serve with nginx
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]