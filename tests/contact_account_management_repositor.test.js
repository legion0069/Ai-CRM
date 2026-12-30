/**
 * Automated Test Suite for Day 2: Contact & Account Management Repository (CRUD & Deduplication)
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { ContactAccountManagementRepositor } = require('../src/features/contact_account_management_repositor');
const { ContactAccountManagementRepositorController } = require('../src/controllers/contact_account_management_repositorController');
const { normalizeEmail, scoreEngagement } = require('../src/utils/contact_account_management_repositorUtils');

test('Day 2 ContactAccountManagementRepositor executes and scores CRM records', async () => {
  const service = new ContactAccountManagementRepositor();
  const res = await service.execute([{ id: 'c1', email: ' Lead@Acme.com ', interactions: 3, icpMatch: true }]);
  assert.equal(res.success, true);
  assert.equal(res.day, 2);
  assert.equal(res.processedCount, 1);
  assert.equal(res.records[0].email, 'lead@acme.com');
  assert.equal(res.records[0].valid, true);
  assert.ok(res.records[0].score >= 0 && res.records[0].score <= 100);
});

test('Day 2 ContactAccountManagementRepositorController returns 200', async () => {
  const controller = new ContactAccountManagementRepositorController();
  const res = await controller.handleRequest({ records: [{ id: 'c2', email: 'ops@example.com' }] });
  assert.equal(res.statusCode, 200);
  assert.equal(res.data.processedCount, 1);
});

test('Day 2 utilities normalize email and bound engagement scores', () => {
  assert.equal(normalizeEmail('  VP@Sales.IO '), 'vp@sales.io');
  assert.equal(scoreEngagement({ interactions: 99, icpMatch: true, recentActivity: true }), 100);
});
