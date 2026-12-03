const numbers = [12, 34, 56];

const digits = numbers.flatMap((number) => [Math.floor(number / 10), number % 10])

// const digits = numbers.flatMap((number) => 
//   const [a, b] = String(number).split("");
//   return [Number(a), Number(b)];
// })

console.log(digits);