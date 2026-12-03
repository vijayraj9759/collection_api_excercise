const marks = [85, 72, 91, 32, 68];

const isAnyStudentScoredBelow40 = () => {
  return marks.some((number) => number < 40);
}

console.log(isAnyStudentScoredBelow40());

