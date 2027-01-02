/**
 * Ai CRM - Controller Handler for Day 5
 * Milestone: Interaction Timeline & Omnichannel Activity Logger
 */
const { InteractionTimelineOmnichannelAct } = require('../features/interaction_timeline_omnichannel_act');

class InteractionTimelineOmnichannelActController {
  constructor(config = {}) {
    this.service = new InteractionTimelineOmnichannelAct(config);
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

module.exports = { InteractionTimelineOmnichannelActController };
