function findCommonMembers(arr1, arr2) {
  const set1 = new Set(arr1);
  const common = [];
  
  for (const item of arr2) {
    if (set1.has(item)) {
      common.push(item);
    }
  }
  
  return common;
}

module.exports = findCommonMembers;

