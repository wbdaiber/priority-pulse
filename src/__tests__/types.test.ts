/**
 * Basic test to verify TypeScript types and Jest setup
 */

import { HorizonType, Priority, Theme, NotificationFrequency } from '../types';

describe('TypeScript Types', () => {
  it('should create a valid Priority object', () => {
    const priority: Priority = {
      id: '1',
      horizonType: HorizonType.DAY,
      rank: 1,
      text: 'Test Priority',
      completed: false,
      completedAt: null,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    };

    expect(priority.id).toBe('1');
    expect(priority.horizonType).toBe(HorizonType.DAY);
    expect(priority.text).toBe('Test Priority');
    expect(priority.completed).toBe(false);
  });

  it('should have all HorizonType values', () => {
    expect(Object.values(HorizonType)).toEqual([
      'day',
      'week',
      'month',
      'quarter',
      'year',
    ]);
  });

  it('should have all Theme values', () => {
    expect(Object.values(Theme)).toEqual(['light', 'dark']);
  });

  it('should have all NotificationFrequency values', () => {
    expect(Object.values(NotificationFrequency)).toEqual([
      'once_daily',
      'twice_daily',
      'three_times_daily',
      'custom',
    ]);
  });
});
