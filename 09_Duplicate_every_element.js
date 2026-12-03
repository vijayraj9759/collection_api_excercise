const numbers = [1, 2, 3, 4];

const duplicateNumbers = numbers.flatMap((element) => [element, element]);

console.log(duplicateNumbers);