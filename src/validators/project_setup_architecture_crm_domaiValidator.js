/**
 * Ai CRM - Schema Validator for Day 1
 * Milestone: Project Setup, Architecture & CRM Domain Schemas
 */

function validateProjectSetupArchitectureCrmDomaiInput(input) {
  const errors = [];
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { valid: false, errors: ['Input record must be a plain object'] };
  }
  if (input.email !== undefined && typeof input.email === 'string' && !input.email.includes('@')) {
    errors.push('Invalid email format');
  }
  if (input.value !== undefined && (typeof input.value !== 'number' || Number.isNaN(input.value))) {
    errors.push('Deal value must be a valid number');
  }
  return { valid: errors.length === 0, errors };
}

module.exports = { validateProjectSetupArchitectureCrmDomaiInput };
