// Longest Unique Substring
function longestUniqueSubstring(str) {
    var result = "";
    var current = "";
    for (var _i = 0, str_1 = str; _i < str_1.length; _i++) {
        var char = str_1[_i];
        if (current.includes(char)) {
            current = current.slice(current.indexOf(char) + 1);
        }
        current += char;
        if (current.length > result.length) {
            result = current;
        }
    }
    return result;
}
console.log(longestUniqueSubstring("abcabcbb"));
