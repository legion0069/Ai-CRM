/**
 * Ai CRM - Controller Handler for Day 4
 * Milestone: Deal & Sales Pipeline Stage State Machine
 */
const { DealSalesPipelineStageStateMach } = require('../features/deal_sales_pipeline_stage_state_mach');

class DealSalesPipelineStageStateMachController {
  constructor(config = {}) {
    this.service = new DealSalesPipelineStageStateMach(config);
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

module.exports = { DealSalesPipelineStageStateMachController };
