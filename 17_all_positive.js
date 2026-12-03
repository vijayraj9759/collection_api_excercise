const arr = [43, 5, 3, 2, 5, 2, 3, 2, 5, 2];
// const arr = [43, 5, 3, 2, 5, 2, 3, 2, 5, -2];

const isArrPositive = arr.every((n) => n > 0);

console.log(isArrPositive);
