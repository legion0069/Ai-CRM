/**
 * Automated Test Suite for Day 3: Lead Capture Pipeline & Multi-Source Ingestion Engine
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { LeadCapturePipelineMultiSourceI } = require('../src/features/lead_capture_pipeline_multi_source_i');
const { LeadCapturePipelineMultiSourceIController } = require('../src/controllers/lead_capture_pipeline_multi_source_iController');
const { normalizeEmail, scoreEngagement } = require('../src/utils/lead_capture_pipeline_multi_source_iUtils');

test('Day 3 LeadCapturePipelineMultiSourceI executes and scores CRM records', async () => {
  const service = new LeadCapturePipelineMultiSourceI();
  const res = await service.execute([{ id: 'c1', email: ' Lead@Acme.com ', interactions: 3, icpMatch: true }]);
  assert.equal(res.success, true);
  assert.equal(res.day, 3);
  assert.equal(res.processedCount, 1);
  assert.equal(res.records[0].email, 'lead@acme.com');
  assert.equal(res.records[0].valid, true);
  assert.ok(res.records[0].score >= 0 && res.records[0].score <= 100);
});

test('Day 3 LeadCapturePipelineMultiSourceIController returns 200', async () => {
  const controller = new LeadCapturePipelineMultiSourceIController();
  const res = await controller.handleRequest({ records: [{ id: 'c2', email: 'ops@example.com' }] });
  assert.equal(res.statusCode, 200);
  assert.equal(res.data.processedCount, 1);
});

test('Day 3 utilities normalize email and bound engagement scores', () => {
  assert.equal(normalizeEmail('  VP@Sales.IO '), 'vp@sales.io');
  assert.equal(scoreEngagement({ interactions: 99, icpMatch: true, recentActivity: true }), 100);
});
