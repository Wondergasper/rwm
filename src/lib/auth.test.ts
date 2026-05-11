import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { canAccessDashboard, canAccessTenantDashboard, createAuthenticatedSession, validateLogin } from './auth';

describe('auth helpers', () => {
  it('rejects empty login credentials', () => {
    const result = validateLogin({ email: '', password: '' });

    assert.equal(result.ok, false);
    assert.deepEqual(result.errors, {
      email: 'Email is required',
      password: 'Password is required',
    });
  });

  it('allows dashboard access only for authenticated agents', () => {
    assert.equal(canAccessDashboard(null), false);
    assert.equal(canAccessDashboard({ isAuthenticated: true, role: 'tenant' }), false);
    assert.equal(canAccessDashboard(createAuthenticatedSession('agent')), true);
  });

  it('allows tenant dashboard access only for authenticated tenants', () => {
    assert.equal(canAccessTenantDashboard(null), false);
    assert.equal(canAccessTenantDashboard({ isAuthenticated: true, role: 'agent' }), false);
    assert.equal(canAccessTenantDashboard(createAuthenticatedSession('tenant')), true);
  });
});
