const students = [
  { name: "Alice", subjects: ["Math", "Science"] },
  { name: "Bob", subjects: ["English", "History"] },
  { name: "Charlie", subjects: ["Math", "Art"] },
];

const subjects = students.flatMap((student) => student.subjects);

console.log(subjects);  