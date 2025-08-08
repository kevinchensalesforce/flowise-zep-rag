FROM flowiseai/flowise:1.4.0

ENV NODE_ENV=production
ENV PORT=3000

CMD ["npm", "run", "start"]