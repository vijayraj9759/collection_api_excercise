const scores = [45, 78, 92, 105, 67];

const isAnyOneWinner = () => {
  return scores.some((score) => score > 100);
}

console.log(isAnyOneWinner());