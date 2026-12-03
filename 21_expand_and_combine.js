const numbers = [1, 2, 3, 4, 5];

const expandedNumbers = numbers.flatMap((number) => {
  return [...'*'.repeat(number)].map((value, index) => {
    return index + 1;
  })
})

console.log(expandedNumbers);