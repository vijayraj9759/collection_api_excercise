const scores = ["alice", "bob", "charlie", "david"];

const isEveryUsernameHas3char = () => {
  return scores.every((username) => username.length >= 3);
}

console.log(isEveryUsernameHas3char());