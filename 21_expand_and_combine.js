const numbers = [1, 2, 3, 4, 5];

const expandedNumbers = numbers.flatMap((n) => numbers.slice(0, n));

console.log(expandedNumbers);