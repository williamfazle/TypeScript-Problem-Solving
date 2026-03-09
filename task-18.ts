// Deep Clone Object

function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

// Example input
const original = {
  name: "Rabby",
  age: 22,
  address: {
    city: "Dhaka"
  }
};

const copy = deepClone(original);

// Modify copy
copy.address.city = "Noakhali";

// Output
console.log("Original:", original);
console.log("Copy:", copy);