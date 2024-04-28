FROM node:20.7.0-alpine3.18 AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./

RUN --mount=type=cache,target=/app/.npm \
    npm set cache /app/.npm && \
    npm ci

FROM node:20.7.0-alpine3.18 AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

FROM node:20.7.0-alpine3.18 AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup -S nodejs && adduser -S nodejs -G nodejs

COPY next.config.js ./
COPY package.json ./package.json

RUN apk --no-cache add curl

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nodejs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nodejs:nodejs /app/.next/static ./.next/static

USER nodejs

EXPOSE 3000

CMD ["node", "server.js"]
