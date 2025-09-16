const input = {a: {b: {c: 2}, d: 3, e: {}}};
let out = {};

function flatten(obj, parentKey = '') {
    for (const key in obj) {
        const currentKey = parentKey ? `${parentKey}.${key}` : key;

        // Recursively flatten objects, but skip empty objects
        if (typeof obj[key] === 'object' && obj[key] !== null && Object.keys(obj[key]).length > 0) {
            flatten(obj[key], currentKey);
        } else {
            out[currentKey] = obj[key];
        }
    }
    return out;
}

//console.log(flatten(input));  // Output: { "a.b.c": 2, "a.d": 3 }

function x(){
    let obj = {a: {b: {c: 2}, d: 3, e: {}}, f: 5}
    for (const key in obj){
        let parent = key
        while(typeof obj[key] == 'object'){
            
        }
    }
}
x()


function printDescending(num){
    if(num > 0){
        console.log(num)
        printDescending(num-1)
    }
}

// printDescending(5)

function printAscending(num, i= 1){
    if(i > num)return;
    console.log(i);
    printAscending(num, i+1)
}
// printAscending(5)

function sumArray(arr, val = 0){
    if(arr.length === 0)return val;
    val += arr[0]
    arr.slice(0, 1)
    return sumArray(arr, val)
}

//console.log(sumArray([1, 2, 3, 4, 5]))


function factorial(n){ //5
    if(n === 0)return 1
    return n * factorial(n - 1) //5 * factorial(5-1) => 4 //4 * factorial(4-1) => 3 //3 * factorial(3-1) => 2 //2 * factorial(2-1) => 1 //1 * factorial(1-1) => 0 return 1
    //5 * factorial(5-1) => 4 return 24*5 = 120 //4 * factorial(4-1) => 3 return 6*4 = 24 //3 * factorial(3-1) => 2 return 2*3 = 6 //2 * factorial(1) => return 1 * 2 = 2 //1 * factorial(0) => 0 return 1
}

// console.log(factorial(5))  //120

function reverseString(str){ // hello
    console.log(str, 'str')
    if(str === '')return str
    return reverseString(str.slice(1)) + str[0] //ello+h  //llo+e //lo+l //o+1 //''+o
}

// console.log(reverseString("hello")) // "olleh"

function isPalindrome(str){
    if(str.length <= 1){
        return true
    }
    let firstLetter = str[0]
    let lastLetter = str[str.length-1]
    if(firstLetter === lastLetter){
        return isPalindrome(str.slice(1, str.length-1))
    }else{
        return false
    }
    
}

// console.log(isPalindrome("racecar"))  // Output: true
// console.log(isPalindrome("hello"))   // Output: falseCalculate a^b recursively

function power(a, b){
    if(b == 0){
        return 1
    }
    return a * power(a, b-1) // 2*(2, 5-1= 4) return 16*2 = 36 //2*(2, 4-1) return 8*2 =16 //2*(2, 3-1) return 4 *2 = 8 //2*(2, 2-1) return 2 * 2 =4 //2*(2, 1-1) return 1 *2 = 2
}
// console.log(power(2, 5))

function maxElement(arr, index = 0){
    if(index == arr.length-1){
        return arr[index]
    }
    return Math.max(arr[index], maxElement(arr, index+1))
}
// console.log(maxElement([5, 10, 3, 25, 7]))

// arr = [5,10,3,5,25,7], index = 0 not equal max(5, maxele([5,10,3,5,25,7], 1))
// arr = [5,10,3,5,25,7], index = 1 not equal max(5, (10, maxele([5,10,3,5,25,7], 1+1)))
// arr = [5,10,3,5,25,7], index = 2 not equal max(5, (10, (3, maxele([5,10,3,5,25,7], 1+1+1))))
// arr = [5,10,3,5,25,7], index = 3 not equal max(5, (10, (3, (5, maxele([5,10,3,5,25,7], 1+1+1+1)))))
// arr = [5,10,3,5,25,7], index = 4 not equal max(5, (10, (3, (5, (25, maxele([5,10,3,5,25,7], 1+1+1+1+1))))))
// arr = [5,10,3,5,25,7], index = length equal max(5, (10, (3, (5, (25, 7))))))

function s(s) {
    let set = new Set()
    let string = ''
    let maxStringlengh = 0
    for(let i = 0; i<s.length; i++){
        for (j=i; j<s.length; j++){
            let val = s[j]
            if(set.has(val)){
                string = Array.from(set).join('')
                set = new Set()
                break;
            }else{
                set.add(s[j])
                maxStringlengh = Math.max(maxStringlengh, set.size)
            }
        }
    }
    return maxStringlengh

};
// console.log(s("dvdf"))

function findmedian (nums1, nums2) {
    let mergedarr = [...nums1, ...nums2].sort((a, b)=> a - b)
    console.log(mergedarr)

    if((mergedarr.length % 2) === 0){
        let median = (mergedarr[mergedarr.length/2 - 1] + mergedarr[mergedarr.length/2])/2
        return median
    }
    else{
        let median = (mergedarr[mergedarr.length/2 -0.5])
        return median
    }
};

// console.log(findmedian(nums1 = [1,2,3,4,5], nums2 = [6,7,8,9,10,11,12,13,14,15,16,17]))

function longestPalindrome (s) {
    let longestString = ''
    for(let i = 0; i < s.length; i++){
        for(let j = i; j < s.length; j++){
            let substring = s.substring(i, j+1)
            if(substring === substring.split('').reverse().join('')){
                if(substring.length > longestString.length){
                    longestString = substring
                }
            }
        }
    }
    return longestString
};


function getUser(id, cb) {
    setTimeout(() => {
        cb({ id, name: "User" + id });
    }, 500);
}

function getUserPosts(userId, cb) {
    setTimeout(() => {
        cb(["Post1", "Post2"]);
    }, 500);
}

function getPostComments(post, cb) {
    setTimeout(() => {
        cb(["Comment1", "Comment2"]);
    }, 500);
}

function getCommentLikes(comment, cb) {
    setTimeout(() => {
        cb(10);  // e.g., 10 likes
    }, 500);
}

let id=1
// getUser(id, (cb)=>{
//     console.log(cb)
//     getUserPosts(id, (cb)=>{
//         console.log(cb)
//         getPostComments(cb[0], (cb)=>{
//             console.log(cb)
//             getCommentLikes(cb[0], (cb)=>{
//                 console.log(cb)
//             })
//         })
//     })
// })



let x = {
    user:{
        peson:"1256",
        name: {
            firstname: "brahmam",
            address:{
                current:{
                    city:{
                        cityname:'vizag',
                        street:'ghuh',
                        pincode:521001
                    }
                },
                permanent:{

                }
            }
        }
    }
}

function getValue(){
    return 521001
}
getValue('pincode')