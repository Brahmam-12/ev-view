class Node{
    constructor(val){
        this.value = val
        this.next = null
    }
}

class LinkedList{
    constructor(){
        this.head = null
    }
    add(val){
        let newNode = new Node(val)
        if(!this.head){
            this.head = newNode
            return;
        }

        let current = this.head
        while(current.next){
            current = current.next
        }
        current.next = newNode
    }
}

function makeNode(arr){
    let linked = new LinkedList()
    arr.forEach(val => linked.add(val))
    return linked.head
}

function revreseList(){
    let head = makeNode([1,2,3,4,5])
    let curr = head;

    //way1 using brute force
    let arr = []
    while(curr){
        arr.push(curr.value)
        curr = curr.next
    }
    let linked = new LinkedList()
    arr.reverse().forEach(x => linked.add(x))
    console.log(linked.head)

    //brute force
    let revHead = head
    let prev = null

    while(revHead){
        let second = revHead.next
        revHead.next = prev
        prev = revHead
        revHead = second
    }
    console.log(prev)
}
// revreseList()

function mergeSortedLists(){
    let l1 = makeNode([1,3,5])
    let l2 = makeNode([1,2,4])

    let dummy = new Node(0)
    let returnVal = dummy
    //brute force
    while(l1 && l2){
        if(l1.value < l2.value){
            dummy.next =  l1
            l1 = l1.next
        }else{
            dummy.next =  l2
            l2 = l2.next
        }
        dummy = dummy.next
    }
    if(l1){
        dummy.next = l1
    }else{
        dummy.next = l2
    }
    return returnVal.next
}
// mergeSortedLists()

function cycleDetection(){
    let node1 = new Node(1)
    let node2 = new Node(2)
    let node3 = new Node(3)
    let node4 = new Node(4)
    
    node1.next = node2
    node2.next = node3
    node3.next = node4
    node4.next = node2

    //using hash set
    let seen = new Set()
    
    let curr = node1
    while(curr){
        if(seen.has(curr)){
            return 'cycle detected'
        }else{
            seen.add(curr,1)
        }
        curr = curr.next
    }
    return 'no cycle'

    //slow and fast pointer algorithm

    let slow = node1
    let fast = node1

    while(fast && fast.next){
        slow = slow.next
        fast = fast.next.next
        if(slow == fast){
            return 'cycle detected'
        }
    }
    return 'no cycle'
}
// cycleDetection()

function reorderList(){
    let head = makeNode([0, 1, 2, 3, 4, 5, 6]) //out = [0, 6, 1, 5, 2, 4, 3]
    
    //brute force 
    let arr = []
    let curr = head
    while(curr){
        arr.push(curr)
        curr = curr.next
    }
    let i = 0
    let j = arr.length - 1
    while(i< j){
        arr[i].next = arr[j]
        i++ 
        if(i <= j){
            arr[j].next = arr[i]
        }
        j--       
    }
    arr[i].next = null
    return arr[0]
}
// reorderList()

function removeNode(){
    let head = makeNode([1,2,3,4])
    let n = 2
    let curr = head

    let length = 0
    while(curr){
        length++
        curr = curr.next
    }
    curr = head
    for(let i = 0; i< length - n-1; i++){
        curr = curr.next
    }
    curr.next = curr.next.next
    return head
}
// removeNode()

function addTwoNodes(){
    let l1 = makeNode([9])
    let l2 = makeNode([9])

    let carry = 0
    let arr = []

    while(l1 || l2 || carry){
        let v1 = l1 ? l1.value : 0
        let v2 = l2 ? l2.value : 0

        let out = v1 + v2 + carry;
        carry = Math.floor(out/10)
        out = out % 10
        arr.push(out)
        l1 = l1 ? l1.next : null
        l2 = l2 ? l2.next : null
    }
}
// addTwoNodes()

function findDuplicates(){
    let head = makeNode([1,2,3,2,2])
    let seen = new Map()

    let curr = head
    while(curr){
        let val = curr.value
        if(seen.has(val)){
            seen.set(val, seen.get(val)+1)
        }else{
            seen.set(val, 1)
        }
        curr = curr.next
    }
    let x = [...seen].filter(([key, val]) => val > 1).map(([key, val])=> key)
    return x
}
// findDuplicates()

function reverse(){
    let head = makeNode([1,2,3,4,5]), left = 1, right = 3

    let curr = head
    let arr = []
    while(left <= right){
        arr.push(curr)
        curr = curr.next
        left++
    }
    for(let i = arr.length-1; i > 0; i--){
        arr[i].next = arr[i-1]
    }
    arr[0].next = curr
    return arr[arr.length-1]
}
// reverse()

function mergeKSortedLists(){
    let l1 = makeNode([1,2,4])
    let l2 = makeNode([1,3,5])
    let l3 = makeNode([3,6])

    let head = new Node(0)
    let dummy = head
    while(l1 && l2 || l1 && l3 || l2 && l3){
        if(l1 && l2 && l3){
            if(l1.value <= l2.value && l1.value <= l3.value ){
                dummy.next = l1
                l1 = l1.next
            }else if(l2.value <= l1.value && l2.value <= l3.value){
                dummy.next = l2
                l2 = l2.next
            }
            else if(l3.value <= l1.value && l3.value <= l2.value){
                dummy.next = l3
                l3 = l3.next
            }
        }else if(l1 && l2){
            if(l1.value <= l2.value) {
                dummy.next = l1; 
                l1 = l1.next
            }
            else {
                dummy.next = l2
                l2 = l2.next
            }
        }else if(l1 && l3){
            if(l1.value <= l3.value) {
                dummy.next = l1
                l1 = l1.next
            }else{
                dummy.next = l3
                l3 = l3.next
            }
        }else if(l2 && l3){
            if(l2.value <= l3.value) {
                dummy.next = l2
                l2 = l2.next
            }else{
                dummy.next = l3
                l3 = l3.next
            }
        }     
        dummy = dummy.next
    }
    if(l1)dummy.next = l1
    else if(l2) dummy.next = l2
    else dummy.next = l3
    return head.next
}
// mergeKSortedLists()

function reverseNodes(){
    let head = makeNode([1,2,3,4,5,6])
    let k = 3
    function findlength(head){
        let curr = head
        let length = 0;
        while(curr){
            length++
            curr = curr.next
        }  
        return length      
    }
    let length = findlength(head)
    let curr = head

    let newDummy = new Node(0)
    let newNodes = newDummy

    while(length-k >= 0){
        let i = 0;
        let dummy = new Node(0)
        let nodes = dummy
        while(i<k){
            nodes.next = new Node(curr.value)
            curr = curr.next
            nodes = nodes.next
            i++
        }
        reverse(dummy.next)
        length = length -k
    }

    function reverse(head){
        let prev = null
        while(head){
            let second = head.next
            head.next = prev
            prev = head
            head = second
        }
        while(newNodes.next){
            newNodes = newNodes.next
        }
        newNodes.next = prev
    }
    if(curr){
        while(newNodes.next){
            newNodes = newNodes.next
        }
        newNodes.next = curr   
    }
    return newDummy.next
}
// reverseNodes()

class Node {
    constructor(val){
        this.value = val
        this.next = null
    }
}

class LinkedList {
    constructor(){
        this.head = null
    }

    add(val){
        let newNode = new Node(val)

        if(!this.head){
            this.head = newNode
            return
        }

        let current = this.head
        while(current.next !== null){
            current = current.next
        }

        current.next = newNode
    }
}

let mainHead = null

function singlyLinkedList(){
    let arr = [1,2,3,4,5,6]
    let linked = new LinkedList()
    arr.forEach((x) => linked.add(x))
    mainHead = linked.head
    return print(mainHead)
}

console.log(singlyLinkedList())

function print(head){
    let out = ''
    while (head) {
        out += head.value + " -> ";
        head = head.next;
    }
    out += "null";
    return out;
}

//Problem 1: Reverse a Singly Linked List
// input 1 → 2 → 3 → 4 → 5 → null  output 5 → 4 → 3 → 2 → 1 → null
function reverse(){
    let head = mainHead
    let second = head.next
    head.next = null
    let prev = head
    while(second){
        head = second.next
        second.next = prev
        prev = second
        second = head
    }

    return print(prev)
}
// console.log(reverse())


//Problem 2: Find the Middle of a Linked List
function findMiddle(){
    let head = mainHead
    let slow = head
    let fast = head

    while(fast && fast.next){
        slow = slow.next
        fast = fast.next.next
    }

    return slow.value
}
// console.log(findMiddle())


//Problem 3: Detect a Cycle in a Linked List (Floyd’s Tortoise and Hare)
function detectCycle(){
    let node1 = new Node(1)
    let node2 = new Node(2)
    let node3 = new Node(3)
    let node4 = new Node(4)
    let node5 = new Node(5)


    node1.next = node2
    node2.next = node3
    node3.next = node4
    node4.next = node5
    node5.next = node2



    let slow = node1
    let fast = node1

    while(fast && fast.next){
        slow = slow.next
        fast = fast.next.next
        if(slow == fast){
            return 'Cycle detected'
        }
    }
}
// console.log(detectCycle())


//Problem 4: Find the Starting Node of the Cycle
function detectCycleNode() {
  let node1 = new Node(1);
  let node2 = new Node(2);
  let node3 = new Node(3);
  let node4 = new Node(4);
  let node5 = new Node(5);
  let node6 = new Node(6);

  node1.next = node2;
  node2.next = node3;
  node3.next = node4;
  node4.next = node5;
  node5.next = node6;
  node6.next = node2; // Creates cycle to node2

  let slow = node1;
  let fast = node1;

  // Phase 1: Detect cycle
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      // Phase 2: Find cycle entry point
      slow = node1; // reset slow to start
      while (slow !== fast) {
        slow = slow.next;
        fast = fast.next;
      }
      return slow.value; // or return slow for the node itself
    }
  }

  return null; // No cycle
}
//console.log("Cycle starts at node:", detectCycleNode());


//Problem 5: Length of Linked List (with or without Loop)
function lengthOfLinkedList(){
    var node1 = new Node(1);
    var node2 = new Node(2);
    var node3 = new Node(3);
    var node4 = new Node(4);
    var node5 = new Node(5);
    var node6 = new Node(6);

    node1.next = node2;
    node2.next = node3;
    node3.next = node4;
    node4.next = node5;
    node5.next = node6;
    node6.next = node3;

    let head = node1

    //find detect cycle
    let slow = head;
    let fast = head;

    let isCycle = false
    while(fast && fast.next){
        slow = slow.next
        fast = fast.next.next

        if(slow == fast){
            isCycle = true
            break
        }
    }
    if(!isCycle){
        let length = 1
        while(head.next){
            head = head.next
            length++
        }
        return length
    }else{
        slow = head
        let beforelen = 0
        while(slow !== fast){
            slow = slow.next
            fast = fast.next
            beforelen++
        }

        let afterlength = 1
        fast = slow.next
        while(slow !== fast){
            afterlength++
            fast = fast.next
        }
        return  `Length of Cycle is ${beforelen + afterlength}, Cycle Length: ${afterlength} Node starts at ${slow.value}`
    }

}
// console.log(lengthOfLinkedList())


// Problem: 6 Remove N-th Node from End of List head = [1, 2, 3, 4, 5], n = 2
// Description: Given the head, remove the N-th node from the end.
function removeNthNode(){
    let slow = mainHead
    let fast = mainHead
    let n = 2
    let length = 0;
    while(slow){
        slow = slow.next
        length++
    }
    console.log(length, 'len')

    for (let i = 0; i < length - n-1; i++) {
        fast = fast.next;
    }

    fast.next = fast.next.next
    return mainHead
    // // If fast is null, we are deleting the head
    // if (!fast) return head.next;

    // while(fast.next){
    //     fast = fast.next
    //     slow = slow.next
    // }
    // slow.next = fast
    // return mainHead

}
// console.log(removeNthNode())


//7. Merge Two Sorted Linked Lists
function mergedTwoSortedLists(){
    let node1 = new Node(1)
    let node2 = new Node(2)
    let node3 = new Node(5)

    node1.next = node2
    node2.next = node3

    let node4 = new Node(3)
    let node5 = new Node(4)
    let node6 = new Node(6)

    node4.next = node5
    node5.next = node6

    let arrnode1 = node1
    let arrnode2 = node4

    let newNode = null
    while(arrnode1 && arrnode2){
        if(arrnode1.value < arrnode2.value){
            if(newNode == null){
                newNode = new Node(arrnode1.value)
                arrnode1 = arrnode1.next
            }else{
                let current = newNode
                while(current.next){
                    current = current.next
                }
                current.next = new Node(arrnode1.value)
                arrnode1 = arrnode1.next
            }   
        }else{
            if(newNode == null){
                newNode = new Node(arrnode2.value)
                arrnode2 = arrnode2.next
            }else{
                let current = newNode
                while(current.next){
                    current = current.next
                }
                current.next = new Node(arrnode2.value)
                arrnode2 = arrnode2.next
            }
        }
    }
    if(arrnode1 == null){
        let current = newNode
        while(current.next){
            current = current.next
        }
        current.next = arrnode2
    }else{
        let current = newNode
        while(current.next){
            current = current.next
        }
        current.next = arrnode1
    }
    let out = print(newNode)
    return out
}
// console.log(mergedTwoSortedLists())


// 8. Palindrome Linked List Problem: Input: 1 -> 2 -> 3 -> 2 -> 1
function palindrome(){
    let node1 = new Node(1)
    let node2 = new Node(2)
    let node3 = new Node(3)
    let node4 = new Node(2)
    let node5 = new Node(1)

    node1.next = node2
    node2.next = node3
    node3.next = node4
    node4.next = node5

    let slow = node1
    let fast = node1
    let firsthalf = null

    while(fast && fast.next){
        if(firsthalf !== null){
            let current = firsthalf
            while(current.next){
                current = current.next
            }
            current.next = new Node(slow.value)
        }else{
            firsthalf = new Node(slow.value)
        }
        slow = slow.next
        fast = fast.next.next
    }

    // let secondhalf = slow.next
    let head = slow.next //2,1
    let second = head.next //1
    head.next = null //2
    let prev = head //2
    while(second){ //1
        head = second.next //null
        second.next = prev //2,1
        prev = second //2,1
        second = head //null
    }
    
    while(prev && firsthalf){
        if(prev.value == firsthalf.value){
            prev = prev.next
            firsthalf = firsthalf.next
        }else{
            return fasle
        }
    }
    return true
}
// console.log(palindrome())


//9. Intersection Point of Two Linked Lists
function inserction(){
    var common = new Node(8)
    var common1 = new Node(4)
    var common2 = new Node(5)
    common.next = common1
    common1.next = common2

    var node1 = new Node(4)
    var node2 = new Node(1)
    node1.next = node2
    node2.next = common

    var node3 = new Node(5)
    var node4 = new Node(6)
    var node5 = new Node(1)
    node3.next = node4
    node4.next = node5
    node5.next = common

    var lista = node1 //4-1-8-4-5-4-1-8-4-5-4-1-8-4-5-4-1-8-4-5-4-1-8-4-5-4-1-8-4-5
    var listb = node3 //5-6-1-8-4-5-5-6-1-8-4-5-5-6-1-8-4-5-5-6-1-8-4-5-5-6-1-8-4-5

    while(lista !== listb){
        lista = lista ? lista.next : node1
        listb = listb ? listb.next : node3
    }
    return lista
}
// console.log(inserction())

//10. Add Two Numbers (Digits Stored in Reverse Order)
function twoNubersSorted(){
    let node1 = new Node(2)
    let node2 = new Node(4)
    let node3 = new Node(3)

    node1.next = node2
    node2.next = node3

    let node4 = new Node(5)
    let node5 = new Node(6)
    let node6 = new Node(4)
    node4.next = node5
    node5.next = node6

    let l1 = node1 //2-4-3
    let l2 = node4 //5-6-4

  let dummy = new Node(0);
  let current = dummy;
  let carry = 0;

  while (l1 !== null || l2 !== null || carry !== 0) {
        let x = l1 !== null ? l1.value : 0;
        let y = l2 !== null ? l2.value : 0;
        let sum = x + y + carry;

        carry = Math.floor(sum / 10);
        let z = sum % 10
        current.next = new Node(sum % 10);
        current = current.next;

        if (l1 !== null) l1 = l1.next;
        if (l2 !== null) l2 = l2.next;
    }
    return dummy.next
}
//console.log(twoNubersSorted())

//11. Remove Duplicates from Sorted Linked List
//Input: 1 -> 1 -> 2 -> 3 -> 3  Output: 1 -> 2 -> 3
function sortedList(){
    let node1 = new Node(1)
    let node2 = new Node(1)
    let node3 = new Node(2)
    let node4 = new Node(3)
    let node5 = new Node(3)

    node1.next = node2
    node2.next = node3
    node3.next = node4
    node4.next = node5

    let main = node1

    while(main){
        if(main.value == main.next.value){
            let rest = main.next.next
            main.next = rest
        }else{
            main = main.next
        }
    }
    return node1
}

// console.log(sortedList())

//15. Rotate List
//Problem: Rotate the list to the right by k places.
//Input: 1 -> 2 -> 3 -> 4 -> 5, k = 2
function rotateList(){
    let head = mainHead
    let dummy = head

    let k = 2

    let length = 0;
    while(dummy){
        length++
        dummy = dummy.next
    }
    dummy = head
    
    let out = head
    for(let i = 0; i < length - k; i++){
        dummy = dummy.next
        if(i == length-k-1){
            out.next = null
        }else out = out.next
    }
    out = dummy
    while(out.next){
        out = out.next
    }
    out.next = head
    return dummy
}
console.log(rotateList())

