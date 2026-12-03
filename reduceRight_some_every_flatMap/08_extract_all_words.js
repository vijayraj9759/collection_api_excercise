const sentences = [
  "JavaScript is fun",
  "Arrays are useful",
  "Functions are powerful",
];

const words = sentences.flatMap((sentence) => sentence.split(" "));

console.log(words);