/**
 * Ai CRM - CRM Utilities for Day 2
 * Milestone: Contact & Account Management Repository (CRUD & Deduplication)
 */

function normalizeEmail(email = '') {
  return String(email).trim().toLowerCase();
}

function scoreEngagement(record = {}, options = {}) {
  const base = Number(options.baseScore ?? 40);
  const interactions = Math.max(0, Number(record.interactions || 0));
  const fitBonus = record.icpMatch ? 25 : 0;
  const recencyBonus = record.recentActivity ? 15 : 0;
  const interactionBonus = Math.min(20, interactions * 4);
  return Math.max(0, Math.min(100, Math.round(base + fitBonus + recencyBonus + interactionBonus)));
}

module.exports = { normalizeEmail, scoreEngagement };
