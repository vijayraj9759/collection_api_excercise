const marks = [85, 72, 91, 32, 68];

const isEveryStudentPassed = () => {
  return marks.every((number) => number > 60);
};

console.log(isEveryStudentPassed())