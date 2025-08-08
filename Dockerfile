FROM flowiseai/flowise:1.4.0

# Production environment
ENV NODE_ENV=production
ENV PORT=3000

# Health check for production monitoring
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
  CMD curl -f http://localhost:3000/api/v1/ping || exit 1

# Use default Flowise entrypoint - no custom overrides