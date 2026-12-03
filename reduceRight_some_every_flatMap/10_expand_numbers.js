const numbers = [1, 2, 3, 4, 5];

const expandedNumbers = numbers.flatMap((element) => {
  if (element % 2 !== 0) return [];
  return [element, element * element];
})

console.log(expandedNumbers);