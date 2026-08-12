function findMissingNumber(arr, n) {
 const total = (n * (n + 1)) / 2;
 const sum = arr.reduce((acc, val) => acc + val, 0);
 return total - sum;
}
const numbers = [1, 2, 4, 6, 3, 7, 8];
const n = 8;
const missingNumber = findMissingNumber(numbers, n);
console.log(missingNumber); // Output: 5