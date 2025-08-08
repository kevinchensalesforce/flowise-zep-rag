#!/bin/bash
# Zeabur CLI Integration Script

# Install Zeabur CLI
echo "Installing Zeabur CLI..."
npm install -g @zeabur/cli

# Login to Zeabur
echo "Login to Zeabur..."
zeabur auth login

# Get project info
echo "Fetching project details..."
zeabur project list

# Get service logs in real-time
echo "Starting real-time log monitoring..."
zeabur service logs --follow --project-id your_project_id --service-id your_service_id

# Get deployment status
zeabur service status --project-id your_project_id --service-id your_service_id