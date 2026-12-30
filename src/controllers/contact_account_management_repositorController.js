/**
 * Ai CRM - Controller Handler for Day 2
 * Milestone: Contact & Account Management Repository (CRUD & Deduplication)
 */
const { ContactAccountManagementRepositor } = require('../features/contact_account_management_repositor');

class ContactAccountManagementRepositorController {
  constructor(config = {}) {
    this.service = new ContactAccountManagementRepositor(config);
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

module.exports = { ContactAccountManagementRepositorController };
