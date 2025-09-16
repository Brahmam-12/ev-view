class NodeRandom {
    constructor(val){
        this.value = val
        this.next = null
        this.random = null
    }
}
class Node {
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
            return
        }

        let curr = this.head
        while(curr.next){
            curr = curr.next
        }
        curr.next = newNode
    }
}

function makeNode (arr){
    let list = new LinkedList()
    arr.forEach(x => list.add(x))
    console.log(this.head)
    return list.head
}

function reverseList(){
    let head  = makeNode([1,2,3,4,5,6])
    let prev = null
     
    while(head){
        let second = head.next
        head.next = prev
        prev = head
        head = second
    }
    return prev
}
reverseList()

function cycleDetection(){
    let node1 = new Node(1)
    let node2 = new Node(2)
    let node3 = new Node(3)
    let node4 = new Node(4)
    let node5 = new Node(5)
    
    node1.next = node2
    node2.next = node3
    node3.next = node4
    node4.next = node5
    node5.next = node3


    //fast and slow approach

    let slow = node1
    let fast = node1
    while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
        if (slow === fast) {
            console.log("cycle detected here");
            //question 3 here after detect the cycle.
            slow = node1;
            while (slow !== fast) {
                slow = slow.next;
                fast = fast.next;
            }
            return slow.value; // Start of cycle
        }
    }
}
cycleDetection()

function mergedTwoSortedLists(){
    let l1 = makeNode([1,3,5])
    let l2 = makeNode([2,4,6])

    let head = new Node(0)
    let dummy = head

    while(l1.next && l2.next){
        if(l1.value < l2.value){
            dummy.next = l1
            l1 = l1.next
        }else{
            dummy.next = l2
            l2 = l2.next
        }
        dummy = dummy.next
    }
    if(l1) dummy.next = l1
    else dummy.next = l2

    return head
}
mergedTwoSortedLists()

function removeNthNodeFromEnd(){
    let head = makeNode([1,2,3,4,5])
    let n = 2
    let length = 0
    let dummy = head;

    while(dummy){
        dummy= dummy.next
        length++
    }
    dummy = head
    let i = 1

    while(i < length - n){
        dummy = dummy.next
        i++
    }
    dummy.next = dummy.next.next
    return head
}
removeNthNodeFromEnd()

function findMiddleNode(){
    let head = makeNode([1,2,3,4,5,6])
    let slow = head
    let fast = head
    while(fast && fast.next){
        if(fast.next.next){
            fast = fast.next.next
        }else{
            return slow.value
        }
        slow = slow.next 
    }
    return slow.value

}
findMiddleNode()

function palindromeLinkedList(){
    let head = makeNode([1,2,2,2])
    let stack = []
    let curr = head

    while(curr){
        stack.push(curr)
        curr = curr.next
    }

    let left = 0;
    let right = stack.length - 1

    while(left < right){
        if(stack[left].value !== stack[right].value) return false
        left ++
        right --
    }
    return true
    
}
palindromeLinkedList()

function intersectionOfTwoList(){
    let l1 = makeNode([4,1])
    let l2 = makeNode([5,6,1])
    let common = makeNode([8,4,5])
    
    let curr = l1
    while(curr.next){
        curr = curr.next
    }
    curr.next = common

    curr = l2
    while(curr.next){
        curr = curr.next
    }
    curr.next = common

// 4, 1, 8, 4, 5, 5, 6, 1, 8, 4, 5
// 5, 6, 1, 8, 4, 5, 4, 1, 8, 4, 5

    let p1 = l1, p2 = l2 
    while(p1 !== p2){
        p1 = p1 ? p1.next : l2
        p2 = p2 ? p2.next : l1
    }
    return p1
}
intersectionOfTwoList()

function rotateList(){
    let k = 2
    let head = makeNode([1,2,3,4,5])

    let length = 0;
    let curr = head;

    while(curr){
        curr = curr.next
        length++
    }

    let i = 1;
    curr = head
    while(i < length -  k){
        curr = curr.next
        i++
    }
    let attached = curr.next
    let dummy = attached
    curr.next = null
    while(attached.next){
        attached = attached.next
    }
    attached.next = head
    return dummy;

}
rotateList()

function removeDuplicatesSortedList(){
    let head = makeNode([1,1,2,3,3])
    let curr = head;

    while(curr.next){
        if(curr.value !== curr.next.value){
            curr = curr.next
        }else{
            curr.next = curr.next.next
        }
    }
    return head
}

removeDuplicatesSortedList()

function removeAllDuplicates(){
    let head = makeNode([1,2,3,3,4,4,5])
    let seen = new Set()
    let curr = head
    let prev = null
    while(curr){
        if(seen.has(curr.value)){
            prev.next = curr.next
        }else{
            seen.add(curr.value)
            prev = curr
        }
        curr = curr.next
    }
    return head
}
removeAllDuplicates()

function addTwoNumbers(){
    // Input: 2 -> 4 -> 3, 5 -> 6 -> 4 (i.e., 342 + 465)
    // Output: 7 -> 0 -> 8 (807)

    let carry = 0;
    let l1 = makeNode([2,4,3])
    let l2 = makeNode([5,6,4])
    let dummy = new Node(0)
    let curr = dummy

    while(l1 || l2 || carry){
        let p1 = l1 ? l1.value : 0
        let p2 = l2 ? l2.value : 0

        let val = ((p1 + p2 + carry) % 10)
        carry = Math.floor((p1 + p2) / 10)

        curr.next = new Node(val)
        curr = curr.next
        l1 = l1 ? l1.next : null
        l2 = l2 ? l2.next : null
    }
    return dummy.next
}
addTwoNumbers()

function multilevelDoublyList(){
    // Input: 1 -> 2 -> 3 -> 4 -> 5, 3 has child 6 -> 7
    // Output: 1 -> 2 -> 3 -> 6 -> 7 -> 4 -> 5
    
    let l1 = makeNode([1,2,3,4,5])
    let child = makeNode([6,7])
    let dummy = { next: l1 }; // temporary dummy node
    let prev = dummy;

    let curr = l1
    let stack = [curr]
    
    while(stack.length > 0){
        let node = stack.pop()

        prev.next = node
        prev = prev.next

        if(node.next) stack.push(node.next)
        if(node.value == 3) stack.push(child)

    }
    return dummy
}

multilevelDoublyList()

function copyListRandom(){
    let n1 = new NodeRandom(7)
    let n2 = new NodeRandom(13)
    let n3 = new NodeRandom(11)
    let n4 = new NodeRandom(10)
    let n5 = new NodeRandom(1)

    n1.next = n2;
    n2.next = n3;
    n3.next = n4;
    n4.next = n5;

    n1.random = null
    n2.random = n1
    n3.random = n5
    n4.random = n3
    n5.random = n1
    
    let head = n1
    let map = new Map();

    let curr = head
    while(curr){
        map.set(curr, new NodeRandom(curr.value));
        curr = curr.next
    }

    curr = head
    while(curr){
        let newNode = map.get(curr);
        newNode.next = curr.next ? map.get(curr.next): null;
        newNode.random = curr.random ? map.get(curr.random): null
        curr = curr.next;
    }

    return map.get(head)

}

copyListRandom()

function partitionNodes(){
    let head = makeNode([1,4,3,2,5,2]);
    let x = 3;

    let curr = head
    let dummy1 = {next : null};
    let dummy2 = {next : null};
    let l1 = dummy1
    let l2 = dummy2

    while(curr){
        if(curr.value < x){
            l1.next = curr
            l1 = l1.next
        }else{
            l2.next = curr
            l2 = l2.next
        }
        curr = curr.next
    }
    l1.next = dummy2.next
    l2.next = null
    return dummy1.next

}
partitionNodes()

function reverseEveryKnodes(){
    let head = makeNode([1,2,3,4,5]), k = 2;

    let curr = head;
    let out = { next: null };
    let tail = out; // keep track of the end of the result list

    while(curr){
        // Check if there are at least k nodes left
        let count = 0;
        let check = curr;
        while(count < k && check){
            check = check.next;
            count++;
        }
        if(count < k){ 
            // Less than k nodes left → just append as is
            tail.next = curr;
            break;
        }

        // Reverse k nodes
        let prev = null;
        let dummy = curr;
        for(let i=0; i<k; i++){
            let next = dummy.next;
            dummy.next = prev;
            prev = dummy;
            dummy = next;
        }

        // Attach reversed block to result
        tail.next = prev;
        tail = curr;   // curr is now the tail of the reversed block
        curr = dummy;  // continue from next block
    }

    return out.next;
}
reverseEveryKnodes()

function swapEvry2Nodes(){
    let head = makeNode([1,2,3,4])
    let dummy = { next: head };   // dummy node before head
    let prev = dummy;

    while(prev.next && prev.next.next){
        let first = prev.next
        let second = prev.next.next

        first.next = second.next
        second.next = first
        prev.next = second

        prev = first
    }

    return dummy.next
}

swapEvry2Nodes()

function groupOddEvenNodes(){
    let head = makeNode([1,2,3,4,5])
    let odd = head
    let even = head.next
    let evenhead = even

    while(even && even.next){
        odd.next = even.next
        odd = odd.next
        
        even.next = odd.next
        even = even.next
    }
    odd.next = evenhead
    return head
}
groupOddEvenNodes()

function deleteNode(){
    let head = makeNode([4,5,1,9])
    let del = 5;
    let prev = {next: head}
    let curr = head
    while(curr){
        if(curr.value == del){
            prev.next = curr.next
            return head
        }else{
            prev =prev.next
            curr = curr.next
        }
    }
}
deleteNode()

function reorderList(){
    let head = makeNode([1,2,3,4,5])
    let stack = []
    let curr = head
    while(curr){
        stack.push(curr)
        curr= curr.next
    }

    let start = 0;
    let end = stack.length-1;

    while(start <end){
        stack[start].next = stack[end]
        start++
        if (start === end) break; // stop if pointers meet
        stack[end].next = stack[start];
        end--;
    }
    stack[start].next = null;

    return head;
    
}
reorderList()