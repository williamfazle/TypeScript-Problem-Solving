// Palindrome Checker
function isPalindrome(sentence) {
    var clean = sentence.toLowerCase().replace(/\s/g, "");
    var reversed = clean.split("").reverse().join("");
    return clean === reversed;
}
console.log(isPalindrome("A man a plan a canal Panama"));
