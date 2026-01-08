const findCommonMembers = require('../utils/findCommonMembers');

describe('findCommonMembers', () => {
  // Positive case: common members exist
  test('should return common members when they exist', () => {
    const arr1 = [1, 2, 3, 4];
    const arr2 = [3, 4, 5, 6];
    const result = findCommonMembers(arr1, arr2);
    expect(result).toEqual([3, 4]);
  });

  // Negative case: no common members
  test('should return empty array when no common members exist', () => {
    const arr1 = [1, 2, 3];
    const arr2 = [4, 5, 6];
    const result = findCommonMembers(arr1, arr2);
    expect(result).toEqual([]);
  });

  // Edge case: empty arrays
  test('should return empty array when both arrays are empty', () => {
    const arr1 = [];
    const arr2 = [];
    const result = findCommonMembers(arr1, arr2);
    expect(result).toEqual([]);
  });

  // Edge case: one empty array
  test('should return empty array when one array is empty', () => {
    const arr1 = [1, 2, 3];
    const arr2 = [];
    const result = findCommonMembers(arr1, arr2);
    expect(result).toEqual([]);
  });

  // Edge case: all members common
  test('should return all members when all are common', () => {
    const arr1 = [1, 2, 3];
    const arr2 = [1, 2, 3];
    const result = findCommonMembers(arr1, arr2);
    expect(result).toEqual([1, 2, 3]);
  });
});

