// Check Anagram
function isAnagram(a, b) {
    var str1 = a.split("").sort().join("");
    var str2 = b.split("").sort().join("");
    return str1 === str2;
}
console.log(isAnagram("listen", "silent"));
