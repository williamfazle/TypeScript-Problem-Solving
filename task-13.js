function searchUsers(users, keyword) {
    var key = keyword.toLowerCase();
    return users.filter(function (user) {
        return user.name.toLowerCase().includes(key) ||
            user.username.toLowerCase().includes(key) ||
            user.email.toLowerCase().includes(key);
    });
}
// Example input
var users = [
    { name: "Tanbir", username: "tanbir123", email: "tanbir@gmail.com" },
    { name: "Fazle", username: "fazle123", email: "fazle@gmail.com" },
    { name: "Rabby", username: "rabby123", email: "rabby@gmail.com" }
];
// Example output
console.log(searchUsers(users, "Rabby"));
