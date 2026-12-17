import { describe, expect, it } from 'vitest';
import { isAccessDenied } from '../../src/app/platform';

describe('isAccessDenied', () => {
  it('tells a refused camera from a cancelled picker', () => {
    expect(isAccessDenied(new Error('User denied access to camera'))).toBe(true);
    expect(isAccessDenied({ message: 'User denied access to photos' })).toBe(true);
    expect(isAccessDenied(new Error('User cancelled photos app'))).toBe(false);
    expect(isAccessDenied(undefined)).toBe(false);
  });
});
