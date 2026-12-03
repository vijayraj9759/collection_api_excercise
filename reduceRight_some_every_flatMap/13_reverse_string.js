const characters = ["H", "E", "L", "L", "O"];

const reverse = characters.reduceRight((acc, char) => acc.concat(char), "");

console.log(reverse);