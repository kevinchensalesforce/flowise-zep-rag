const Airtable = require('airtable');
const DOMPurify = require('isomorphic-dompurify');

// ENVIRONMENT VALIDATION - Production ready
const requiredEnvVars = ['AIRTABLE_API_KEY', 'AIRTABLE_BASE_ID', 'AIRTABLE_TABLE_NAME'];
requiredEnvVars.forEach(envVar => {
    if (!process.env[envVar]) {
        throw new Error(`Missing required environment variable: ${envVar}`);
    }
});

const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
const AIRTABLE_TABLE_NAME = process.env.AIRTABLE_TABLE_NAME;

// SECURE CONNECTION - Production RAG data source
const airtableBase = new Airtable({apiKey: AIRTABLE_API_KEY}).base(AIRTABLE_BASE_ID);

// RAG INTEGRATION CONNECTOR
class AirtableRAGConnector {
    // RETRIEVES RECORDS FOR RAG CONTEXT - Production secure
    async getRecordsForRAG(query) {
        try {
            const sanitizedQuery = query.replace(/"/g, '\\"');
            
            const records = await airtableBase(AIRTABLE_TABLE_NAME).select({
                filterByFormula: `SEARCH("${sanitizedQuery}", {Content})`,
                maxRecords: 100
            }).all();
            
            return records.map(record => ({
                id: record.id,
                content: record.get('Content') || '',
                metadata: record.get('Metadata') || {}
            }));
        } catch (error) {
            console.error(`RAG Query Error:`, error.message);
            throw new Error('Failed to retrieve RAG records');
        }
    }
    
    // STORES RAG RESULTS - Production secure
    async storeRAGResults(results) {
        try {
            if (!Array.isArray(results)) throw new Error('Invalid results format');
            
            const sanitizedResults = results.map(result => ({
                Content: result.content || '',
                Metadata: JSON.stringify(result.metadata || {})
            }));
            
            await airtableBase(AIRTABLE_TABLE_NAME).create(sanitizedResults);
        } catch (error) {
            console.error('RAG Store Error:', error.message);
            throw new Error('Failed to store RAG results');
        }
    }
}

module.exports = AirtableRAGConnector;