// task 1 intermediate
let text = "iam a programming ";
let words = text.trim().split(/\s+/);
let count = text.replace(/\s+/g, '').length;
let freq = {};
let maxFreq = 0;
let mostFrequentWord = "";
words.forEach(word => {
    if (freq[word]) {
        freq[word]++;
    } else {
        freq[word] = 1;
    }
    if (freq[word] > maxFreq) {
        maxFreq = freq[word];
        mostFrequentWord = word;
    }
});
// task2 intermediate
let nums = [1, 2, 3, 4, 5];
let uninums  = [...new Set(nums)];
uninums.sort((a, b) => a - b);
let sum = uninums.reduce((total, current) => total + current, 0);


//task 3 intermediate   
let nsarray = [1, [2, 3], [4, 5, [6, 7]]];
let flatten = nsarray.flat(Infinity);

//out put 

console.log("Number of characters (excluding spaces):", count);
console.log("Most frequent word:", mostFrequentWord);
console.log("Sorted unique numbers:", uninums);
console.log("Sum of unique numbers:", sum);
console.log("Flattened array:", flatten);