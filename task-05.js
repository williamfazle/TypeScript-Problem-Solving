// Sort Users by Age and Name
function sortUsers(users) {
    return users.sort(function (a, b) {
        if (a.age === b.age) {
            return a.name.localeCompare(b.name);
        }
        return a.age - b.age;
    });
}
var people = [
    { name: "tanbir", age: 22 },
    { name: "Fazle", age: 23 },
    { name: "Rabby", age: 20 }
];
console.log(sortUsers(people));
