const students = [
  { name: "Alice", marks: 85 },
  { name: "Bob", marks: 72 },
  { name: "Charlie", marks: 91 },
  { name: "David", marks: 65 },
];

// Whether every student has passed.
// Whether at least one student has scored above 90.
// Whether every student has a name containing at least three characters. 


const isEveryStudentPassed = students.every((student) => student.marks > 40);
const isAnyOneTopper = students.some((student) => student.marks > 90);
const isEveryStudentHasLongName = students.every((student) => student.name.length >= 3);

console.log(isEveryStudentPassed, isAnyOneTopper, isEveryStudentHasLongName);