# Deployment Credentials

## Zeabur Environment Variables
```
FLOWISE_USERNAME=admin
FLOWISE_PASSWORD=[set in Zeabur dashboard]
ANTHROPIC_API_KEY=[from .env]
ZEP_API_KEY=[from .env]
ZEP_COLLECTION=flowise_memory
```

## Login Info
- URL: https://mytestingdomain.zeabur.app
- Username: admin
- Password: [check Zeabur variables]

## Troubleshooting
1. Check Zeabur logs for auth errors
2. Verify variable names (FLOWISE not FLOWWISE)
3. Redeploy after variable changes
4. Clear build cache if needed