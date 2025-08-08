# Latest Flowise Migration Guide

## Changes Made for Latest Version:

### 1. Docker Configuration
- Updated to `flowiseai/flowise:latest`
- Uses official Flowise base image
- Improved environment handling

### 2. Package Dependencies
- Added `flowise: ^2.0.0`
- Updated Airtable integration
- Removed npx dependency

### 3. New Environment Variables
- `FLOWISE_SECRETKEY_OVERWRITE` - Enhanced security
- `FLOWISE_LOG_LEVEL` - Better debugging
- `FLOWISE_TOOL_FUNCTION_*` - Custom tool support

### 4. Breaking Changes Handled
- Updated start command
- Fixed component dependencies
- Enhanced error handling

## Deployment Steps:
1. Update Zeabur environment variables
2. Remove version pinning
3. Deploy latest image
4. Test all integrations

## Rollback Plan:
If issues occur, revert to:
```
flowiseai/flowise:1.4.0
```