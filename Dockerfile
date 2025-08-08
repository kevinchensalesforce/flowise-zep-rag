FROM flowiseai/flowise:1.4.0

# Set environment variables
ENV PORT=3000
ENV NODE_ENV=production

# Use default Flowise entrypoint
# No custom CMD needed - uses image default