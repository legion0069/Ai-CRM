/**
 * Automated Test Suite for Day 4: Deal & Sales Pipeline Stage State Machine
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { DealSalesPipelineStageStateMach } = require('../src/features/deal_sales_pipeline_stage_state_mach');
const { DealSalesPipelineStageStateMachController } = require('../src/controllers/deal_sales_pipeline_stage_state_machController');
const { normalizeEmail, scoreEngagement } = require('../src/utils/deal_sales_pipeline_stage_state_machUtils');

test('Day 4 DealSalesPipelineStageStateMach executes and scores CRM records', async () => {
  const service = new DealSalesPipelineStageStateMach();
  const res = await service.execute([{ id: 'c1', email: ' Lead@Acme.com ', interactions: 3, icpMatch: true }]);
  assert.equal(res.success, true);
  assert.equal(res.day, 4);
  assert.equal(res.processedCount, 1);
  assert.equal(res.records[0].email, 'lead@acme.com');
  assert.equal(res.records[0].valid, true);
  assert.ok(res.records[0].score >= 0 && res.records[0].score <= 100);
});

test('Day 4 DealSalesPipelineStageStateMachController returns 200', async () => {
  const controller = new DealSalesPipelineStageStateMachController();
  const res = await controller.handleRequest({ records: [{ id: 'c2', email: 'ops@example.com' }] });
  assert.equal(res.statusCode, 200);
  assert.equal(res.data.processedCount, 1);
});

test('Day 4 utilities normalize email and bound engagement scores', () => {
  assert.equal(normalizeEmail('  VP@Sales.IO '), 'vp@sales.io');
  assert.equal(scoreEngagement({ interactions: 99, icpMatch: true, recentActivity: true }), 100);
});
