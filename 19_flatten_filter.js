const numbers = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

const evenNumbers = numbers.flatMap((row) => {
  return row.flatMap(number => {
    if (number % 2 === 0) return [number];
    return [];
  })
})

console.log(evenNumbers);