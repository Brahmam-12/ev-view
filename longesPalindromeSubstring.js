// Input: s = "babad"
// Output: "bab"
// Explanation: "aba" is also a valid answer.

// Input: s = "cbbd"
// Output: "bb"

let s = 'babad';
let longestSubString = '';

for(let i = 0; i < s.length; i++){
    for(let j = i; j < s.length; j++){
        let substring = s.substring(i, j+1)
        if(substring === substring.split('').reverse().join('')){
            if(substring.length >= longestSubString.length){
                longestSubString = substring
            }
        }
    }
    console.log(longestSubString)
}
// console.log(longestSubString)
