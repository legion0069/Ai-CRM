/**
 * Automated Test Suite for Day 5: Interaction Timeline & Omnichannel Activity Logger
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { InteractionTimelineOmnichannelAct } = require('../src/features/interaction_timeline_omnichannel_act');
const { InteractionTimelineOmnichannelActController } = require('../src/controllers/interaction_timeline_omnichannel_actController');
const { normalizeEmail, scoreEngagement } = require('../src/utils/interaction_timeline_omnichannel_actUtils');

test('Day 5 InteractionTimelineOmnichannelAct executes and scores CRM records', async () => {
  const service = new InteractionTimelineOmnichannelAct();
  const res = await service.execute([{ id: 'c1', email: ' Lead@Acme.com ', interactions: 3, icpMatch: true }]);
  assert.equal(res.success, true);
  assert.equal(res.day, 5);
  assert.equal(res.processedCount, 1);
  assert.equal(res.records[0].email, 'lead@acme.com');
  assert.equal(res.records[0].valid, true);
  assert.ok(res.records[0].score >= 0 && res.records[0].score <= 100);
});

test('Day 5 InteractionTimelineOmnichannelActController returns 200', async () => {
  const controller = new InteractionTimelineOmnichannelActController();
  const res = await controller.handleRequest({ records: [{ id: 'c2', email: 'ops@example.com' }] });
  assert.equal(res.statusCode, 200);
  assert.equal(res.data.processedCount, 1);
});

test('Day 5 utilities normalize email and bound engagement scores', () => {
  assert.equal(normalizeEmail('  VP@Sales.IO '), 'vp@sales.io');
  assert.equal(scoreEngagement({ interactions: 99, icpMatch: true, recentActivity: true }), 100);
});
