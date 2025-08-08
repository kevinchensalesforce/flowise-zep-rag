const Airtable = require('airtable');

// ENVIRONMENT SETUP - Must match .env master config
const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
const AIRTABLE_TABLE_NAME = process.env.AIRTABLE_TABLE_NAME;

// INITIALIZE CONNECTION - Core RAG data source
const base = new Airtable({apiKey: AIRTABLE_API_KEY}).base(AIRTABLE_BASE_ID);

// RAG INTEGRATION CONNECTOR
class AirtableRAGConnector {
    // RETRIEVES RECORDS FOR RAG CONTEXT
    async getRecordsForRAG(query) {
        const records = await base(AIRTABLE_TABLE_NAME).select({
            filterByFormula: `SEARCH("${query}", {Content})`
        }).all();
        
        return records.map(record => ({
            id: record.id,
            content: record.get('Content'),
            metadata: record.get('Metadata')
        }));
    }
    
    // STORES RAG RESULTS BACK TO AIRTABLE
    async storeRAGResults(results) {
        await base(AIRTABLE_TABLE_NAME).create(results);
    }
}

module.exports = AirtableRAGConnector;