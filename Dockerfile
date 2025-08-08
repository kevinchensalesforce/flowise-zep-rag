FROM flowiseai/flowise:latest

# Copy custom configurations
COPY . /opt/flowise

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Expose port
EXPOSE 3000

# Use Flowise's built-in start command
CMD ["npm", "run", "start"]