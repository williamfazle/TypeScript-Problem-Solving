// Deep Clone Object
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}
// Example input
var original = {
    name: "Rabby",
    age: 22,
    address: {
        city: "Dhaka"
    }
};
var copy = deepClone(original);
// Modify copy
copy.address.city = "Noakhali";
// Output
console.log("Original:", original);
console.log("Copy:", copy);
