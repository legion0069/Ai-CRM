/**
 * Automated Test Suite for Day 1: Project Setup, Architecture & CRM Domain Schemas
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { ProjectSetupArchitectureCrmDomai } = require('../src/features/project_setup_architecture_crm_domai');
const { ProjectSetupArchitectureCrmDomaiController } = require('../src/controllers/project_setup_architecture_crm_domaiController');
const { normalizeEmail, scoreEngagement } = require('../src/utils/project_setup_architecture_crm_domaiUtils');

test('Day 1 ProjectSetupArchitectureCrmDomai executes and scores CRM records', async () => {
  const service = new ProjectSetupArchitectureCrmDomai();
  const res = await service.execute([{ id: 'c1', email: ' Lead@Acme.com ', interactions: 3, icpMatch: true }]);
  assert.equal(res.success, true);
  assert.equal(res.day, 1);
  assert.equal(res.processedCount, 1);
  assert.equal(res.records[0].email, 'lead@acme.com');
  assert.equal(res.records[0].valid, true);
  assert.ok(res.records[0].score >= 0 && res.records[0].score <= 100);
});

test('Day 1 ProjectSetupArchitectureCrmDomaiController returns 200', async () => {
  const controller = new ProjectSetupArchitectureCrmDomaiController();
  const res = await controller.handleRequest({ records: [{ id: 'c2', email: 'ops@example.com' }] });
  assert.equal(res.statusCode, 200);
  assert.equal(res.data.processedCount, 1);
});

test('Day 1 utilities normalize email and bound engagement scores', () => {
  assert.equal(normalizeEmail('  VP@Sales.IO '), 'vp@sales.io');
  assert.equal(scoreEngagement({ interactions: 99, icpMatch: true, recentActivity: true }), 100);
});
