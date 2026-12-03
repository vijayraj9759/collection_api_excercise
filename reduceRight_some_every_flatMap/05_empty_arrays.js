console.log([].some((n) => n > 0)); // false
console.log([].every((n) => n > 0));  // true
console.log([].some((n) => false)); // false
console.log([].every((n) => false)); // true
