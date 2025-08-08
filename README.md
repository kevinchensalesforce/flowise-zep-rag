# Flowise + Zep RAG Setup

## Quick Start (Get Live Today!)

1. **Run setup script:**
   ```
   setup.bat
   ```

2. **Start Flowise:**
   ```
   npx flowise start
   ```

3. **Access Flowise:** https://yourcloudagents.com

4. **Import chatflow:**
   - Start with `claude_simple_chatflow.json` for basic functionality
   - Then try `claude_zep_chatflow.json` for advanced Zep integration

## Configuration

### Anthropic API Key
- In Flowise UI: Settings → Credentials → Add Anthropic API
- Use your key from `.env` file

### Environment Variables
```
ZEP_API_KEY=your_zep_project_api_key
ZEP_COLLECTION=flowise_memory
ANTHROPIC_API_KEY=your_anthropic_api_key
```

## Files
- `claude_simple_chatflow.json` - Basic Claude chat (start here)
- `claude_zep_chatflow.json` - Advanced with Zep memory
- `globaltest.py` - Test Zep connection
- `.env` - API keys (never commit)

## Troubleshooting
- If import fails, check Flowise version compatibility
- Test Zep connection with: `python globaltest.py`
- Ensure all API keys are valid in `.env`