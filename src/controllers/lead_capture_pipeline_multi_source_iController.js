/**
 * Ai CRM - Controller Handler for Day 3
 * Milestone: Lead Capture Pipeline & Multi-Source Ingestion Engine
 */
const { LeadCapturePipelineMultiSourceI } = require('../features/lead_capture_pipeline_multi_source_i');

class LeadCapturePipelineMultiSourceIController {
  constructor(config = {}) {
    this.service = new LeadCapturePipelineMultiSourceI(config);
  }

  async handleRequest(req = {}) {
    try {
      const records = req.records || req.body?.records || [];
      const options = req.options || req.body?.options || {};
      const data = await this.service.execute(records, options);
      return { statusCode: 200, data };
    } catch (err) {
      return { statusCode: 500, error: err.message || 'CRM controller error' };
    }
  }
}

module.exports = { LeadCapturePipelineMultiSourceIController };
