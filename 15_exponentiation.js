const numbers = [3, 2, 2];

const result = numbers.reduceRight((a, b) => b ** a);

console.log(result);