const words = ["JavaScript", "is", "interesting"];

const string = words.reduceRight((acc, word) => acc.concat(" ", word));

console.log(string);