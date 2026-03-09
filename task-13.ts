interface UserSearch {
  name: string;
  username: string;
  email: string;
}

function searchUsers(users: UserSearch[], keyword: string): UserSearch[] {
  const key = keyword.toLowerCase();

  return users.filter(user =>
    user.name.toLowerCase().includes(key) ||
    user.username.toLowerCase().includes(key) ||
    user.email.toLowerCase().includes(key)
  );
}

// Example input
const users: UserSearch[] = [
  { name: "Tanbir", username: "tanbir123", email: "tanbir@gmail.com" },
  { name: "Fazle", username: "fazle123", email: "fazle@gmail.com" },
  { name: "Rabby", username: "rabby123", email: "rabby@gmail.com" }
];

// Example output
console.log(searchUsers(users, "Rabby"));