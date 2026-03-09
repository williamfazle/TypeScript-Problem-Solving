// Most Frequent Word
function mostFrequentWord(text) {
    var words = text.split(" ");
    var count = {};
    words.forEach(function (word) {
        count[word] = (count[word] || 0) + 1;
    });
    var maxWord = "";
    var maxCount = 0;
    for (var word in count) {
        if (count[word] > maxCount) {
            maxCount = count[word];
            maxWord = word;
        }
    }
    return maxWord;
}
console.log(mostFrequentWord("javascript is powerful and javascript is popular"));
