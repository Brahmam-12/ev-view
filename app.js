function findTarget(){
    nums = [2, 7, 11, 15], target = 9
    Output = [0, 1]    

    let map = new Map()
    for(let i = 0; i < nums.length; i++){
        let diff = target - nums[i]
        if(map.has(diff)){
            return [map.get(diff), i]
        }else{
            map.set(nums[i], i)
        }
    }
}
// console.log(findTarget())

function palindrome(){
    s = "A man, a plan, a canal: Panama"
    // Output =true
    let str = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
    let left = 0
    let right = str.length-1
    let len = Math.floor(str.length / 2)

    for( let i = 0; i< len; i ++){
        let x = str[left]
        let y = str[right]
        if(x === y){
            left = left + 1
            right = right - 1
        }
        else{
            return false
        }
    }
    return true
}
// console.log(palindrome())

function nonIndexing(){ //first Non-Repeating Character
    s = "aabb"
    Output = -1

    let map = new Map()

    for(let i = 0; i< s.length; i++){
        if(map.has(s[i])){
            map.set(s[i], map.get(s[i]) + 1)
        }else{
            map.set(s[i], 1)
        }
    }

    for(let [key, value] of map){
        if(value == 1){
            return key
        }
    }
    return -1
}
// console.log(nonIndexing())

function Factorial(n){ //Factorial of a Number
    if (n == 1) return 1
    return n * Factorial(n - 1)
}
// console.log(Factorial(5))

function subArray(arr, k){ //Maximum Sum Subarray of Size k
    let max = 0
    let val = 0
    for(let i = 0; i< k; i++){
        val+=arr[i]
    }
    max = Math.max(max, val)

    for( let i = 0; i < arr.length - k; i++){
        val = val - arr[i]
        val = val + arr[i+k]
        max = Math.max(max, val)
    }
    return max
}
// console.log(subArray([2, 1, 5, 1, 3, 2], 3))

function fib(n){
    if (n == 1) return 1
    if(n == 0) return 0
    return fib(n-1) + fib(n-2)
}
// console.log(fib(6))

function sortedArray(arr1, arr2){
    let arr = [...arr1, ...arr2]
    for(let i = 0; i< arr.length - 1; i++){
        for(let j= 0; j<arr.length - 1; j++){
            if(arr[j] > arr[j + 1]){
                const temp = arr[j]
                arr[j] = arr[j+1]
                arr[j+1] = temp
            }
        }
    }
    return arr
}
// console.log(sortedArray([1,3,5],[4,2,6]))

function reverseInteger(x) {
    const isNegative = x < 0;
    let reversed = 0;
    x = Math.abs(x);

    while (x > 0) {
        let digit = x % 10;
        reversed = reversed * 10 + digit;
        x = Math.floor(x / 10);
    }

    // Handle 32-bit integer overflow
    if (reversed > 0x7FFFFFFF) return 0;

    return isNegative ? -reversed : reversed;
}
//console.log(reverseInteger(-123));  // Output: -321

function buyAndSellStock(){
    let arr = [7,1,5,3,6,4]
    let buyday = arr[0]
    let profit = 0;

    for(let i = 1; i < arr.length; i++){
        if(arr[i] < buyday){
            buyday = arr[i]
        }else{
            let value = arr[i] - buyday
            profit = Math.max(profit, value)
        }
    }
    return profit
}
//console.log(buyAndSellStock())

function longestSubstring(){// 3. Longest Substring Without Repeating Characters 
// Input: s = "abcabcbb" Output: 3 Explanation: The longest substring without repeating characters is "abc".
    let s = "pwwkew"
    let map = new Map()
    let strlength = 0;

    for(let i = 0; i<s.length; i++){
        if(!map.has(s[i])){
            map.set(s[i], 1)
        }
        else{
            // console.log(map.size)
            strlength = Math.max(strlength, map.size)
            map = new Map().set(s[i], 1)
        }
    }
    return strlength

}
//console.log(longestSubstring())

function moveZerosToEnd(){ //4. Move Zeroes to End
    let nums = [0, 1, 0, 3, 12] //Output: [1, 3, 12, 0, 0]
    let insertPos = 0
    for(let i = 0; i < nums.length; i++){
       if(nums[i] !== 0){
        nums[insertPos] = nums[i]
        insertPos++
       }
    }
    while(insertPos < nums.length){
        nums[insertPos] = 0
        insertPos++
    }
    return nums
}
// console.log(moveZerosToEnd())

function duplicates(){ //. Find Duplicate Number
    nums = [1, 3, 4, 2, 2] //Output: 2Explanation: The number 2 is duplicated.
    let map = new Map()
    for(let i = 0; i < nums.length; i++){
        if(!map.has(nums[i])){
            map.set(nums[i], 1)
        }else{
            return nums[i]
        }
    }
}
// console.log(duplicates())

function productArray(){
    nums = [1,2,3,4]
    n= nums.length
    let left = Array(nums.length).fill(1)
    let right = Array(nums.length).fill(1)
    let result = Array(nums.length).fill(1)


    for(let i = 1; i< nums.length; i++){
        left[i] = nums[i-1] * left[i-1]
    }
    // console.log(left)

    for(let i = nums.length - 2; i >= 0; i--){
        right[i] = nums[i+1] * right[i+1]
    }
    // console.log(right)
    // Build result array
    for (let i = 0; i < n; i++) {
        result[i] = left[i] * right[i];
    }
    console.log("Left:", left);
    console.log("Right:", right);
    console.log("Result:", result);  // Expected: [24, 12, 8, 6]
}
productArray()

function reverseLinkedList(){

    class NewNode {
        constructor(val){
            this.value = val;
            this.next = null
        }
    }

    class LinkedList {
        constructor(){
            this.head = null;
        }

        add(val){
            let newNode =  new  NewNode(val)
            if(!this.head){
                this.head = newNode
                return
            }
            
            let current = this.head
            while(current.next){
                current = current.next
            }
            current.next = newNode
        }
        print(head){
            let result = ''
            let current = head
            while(current.next){
                result += current.value + ' -> '
                current = current.next
            }
            result += current.value
            console.log(result)
        }

        reverse(){
            let current = this.head
            let prev = null
            while(current){
                let next = current.next
                current.next = prev
                prev = current
                current = next
            }
            this.print(prev)
        }
    }
    let arr = [ 1,2,3,4,5]
    let list = new LinkedList()
    arr.forEach(val => list.add(val))
    // list.print(list.head)
    // list.reverse()
    console.log(list.head)

    let slow = list.head;
    let fast = list.head;
    while(slow && fast.next){
        slow = slow.next
        fast = fast.next.next
        if(slow === fast) return true;
    }
    return false;
}
// console.log(reverseLinkedList())

function arrays(){
    let arr = [1,2,5,1,0]
    let map = new Map()
    for(let i = 0; i< arr.length; i++){
        if(!map.has(arr[i])){
            map.set(arr[i], 1)
        }else{
            return `First repeating element is ${arr[i]}`
        }
    }
    return "Not found any repeated element"
}
// console.log(arrays())

function strings(){
    let str = "taco cat"
    let s = str.toLowerCase().replace(/[^a-z]/g, '');
    let start = 0
    let end = s.length-1
    let l = s.length.floor()

    for(let i = 0; i< l; i++){
        if(s[start] == s[end]){
            start++
            end = end - 1
        }
        else{
            return false
        }
    }
    return true
}
// console.log(strings())

function hashing(){
    let arr = [2,5,7,0,5]
    let k = 9;
    let map = new Map()
    for(let i = 0; i< arr.length; i++){
        let diff = k - arr[i]
        if(map.has(diff)){
            return [map.get(diff), i]
        }else{
            map.set(arr[i], 1)
        }
    }
    return "Not Found"
}
// console.log(hashing())

function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1; // not found
}
//console.log(binarySearch([1,2,3,5,6,7,9], 7)); // ✅ Output: 5