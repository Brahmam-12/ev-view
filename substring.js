let s = "pwwkew";
let set = new Set(); //{'p', 'w'}
let left = 0;
let max = 0;

for(let i = 0; i<s.length; i++){
    if(set.has(s[i])){
        while(set.has(s[i])){
            set.delete(s[left]);
            left++
        }
        // set.add(s[i])
    }
    set.add(s[i])
    max = Math.max(max, i-left +1)
}
console.log(max)