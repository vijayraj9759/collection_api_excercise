const usernames = ["alice", "bob", "charlie", "david"];

const isEveryUsernameHas3char = () => {
  return usernames.every((username) => username.length >= 3);
}

console.log(isEveryUsernameHas3char());