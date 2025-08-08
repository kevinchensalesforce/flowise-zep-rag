FROM flowiseai/flowise:1.4.0

ENV NODE_ENV=production
ENV PORT=3000

# Healthcheck for Flowise (checks if port 3000 is up)
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
	CMD wget --spider -q http://localhost:3000/ || exit 1

CMD ["npm", "run", "start"]