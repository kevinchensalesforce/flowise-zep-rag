const axios = require('axios');

// Zeabur API Integration for Real-time Monitoring
class ZeaburMonitor {
    constructor(token) {
        this.token = token;
        this.baseURL = 'https://gateway.zeabur.com/graphql';
    }

    async getServiceLogs(projectId, serviceId) {
        const query = `
            query GetServiceLogs($projectId: String!, $serviceId: String!) {
                project(id: $projectId) {
                    service(id: $serviceId) {
                        logs {
                            timestamp
                            message
                            level
                        }
                    }
                }
            }
        `;
        
        try {
            const response = await axios.post(this.baseURL, {
                query,
                variables: { projectId, serviceId }
            }, {
                headers: {
                    'Authorization': `Bearer ${this.token}`,
                    'Content-Type': 'application/json'
                }
            });
            
            return response.data.data.project.service.logs;
        } catch (error) {
            console.error('Error fetching logs:', error.message);
            return [];
        }
    }

    async getDeploymentStatus(projectId, serviceId) {
        console.log(`Monitoring service: ${serviceId}`);
        console.log(`Project: ${projectId}`);
        
        // Poll for logs every 5 seconds
        setInterval(async () => {
            const logs = await this.getServiceLogs(projectId, serviceId);
            logs.forEach(log => {
                console.log(`[${log.timestamp}] ${log.level}: ${log.message}`);
            });
        }, 5000);
    }
}

// Usage - Replace with your actual IDs
const monitor = new ZeaburMonitor('your_zeabur_token');
monitor.getDeploymentStatus('your_project_id', 'your_service_id');

module.exports = ZeaburMonitor;