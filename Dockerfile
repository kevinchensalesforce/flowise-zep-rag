# ===== LIVE MVP DOCKERFILE - ABSOLUTE MINIMAL =====
FROM flowiseai/flowise:1.4.0

# ===== MVP ENVIRONMENT ONLY =====
ENV NODE_ENV=production
ENV PORT=3000

# ===== COMMENTED OUT - NOT NEEDED FOR LIVE MVP =====
# Health check for production monitoring
# HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
#   CMD curl -f http://localhost:3000/api/v1/ping || exit 1

# ===== MVP: Use default Flowise entrypoint =====
# No custom CMD needed - uses image default