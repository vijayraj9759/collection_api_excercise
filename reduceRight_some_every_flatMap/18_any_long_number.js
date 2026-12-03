const names = ["vijay raj yadav", "Munna", "Rajesh"];
// const names = ["vijay", "Munna", "Rajesh"];

const isAnyNameLong = names.some((name) => name.length > 10);

console.log(isAnyNameLong);