class Tree {
    constructor(val){
        this.value = val;
        this.left = null
        this.right = null
    }
}

function makeTree(){
    let n1 = new Tree(1)
    let n2 = new Tree(2)
    let n3 = new Tree(3)
    let n4 = new Tree(4)
    let n5 = new Tree(5)
    let n6 = new Tree(6)
    let n7 = new Tree(7)
    let n8 = new Tree(8)
    let n9 = new Tree(9)
    let n10 = new Tree(10)

    // Level 1
    n1.left = n2
    n1.right = n3

    // Level 2
    n2.left = n4
    n2.right = n5
    n3.left = n6
    n3.right = n7

    // Level 3
    n4.left = n8
    n4.right = n9
    n5.left = n10

    return n1
}

function inorderTraversal(){
    let curr = makeTree()
    //recursion
    function inorder(head, res = []){ //left, root, right
        if(!head) return res;

        inorder(head.left, res)
        res.push(head.value)
        inorder(head.right, res)
        return res
    }
    inorder(curr)

    //brute force
    let stack = []
    let res = []
    while(curr || stack.length > 0){
        while(curr){
            stack.push(curr)
            curr = curr.left
        }
        curr = stack.pop()
        res.push(curr.value)
        curr = curr.right
    }
    return res;

}

inorderTraversal()

function preOrderTraversal(){
    let curr = makeTree()
    //recurssion -> root-left-right

    function preorder(root, res =[]){
        if(!root) return res;

        res.push(root.value)
        preorder(root.left, res)
        preorder(root.right, res)
    }
    preorder(curr)

    //brute force
    let stack = []
    let res = []
    while(curr || stack.length){
        while(curr){
            res.push(curr.value)
            stack.push(curr)
            curr = curr.left
        }
        curr = stack.pop()
        curr = curr.right
    }
    return  res
}

preOrderTraversal()

function postOrderTraversal(){
    let curr = makeTree()

    //recurssion left- right- root
    function postorder(root, res = []){
        if(!root) return res

        postorder(root.left, res)
        postorder(root.right, res)
        res.push(root.value)
        return res
    }
    postorder(curr)

    //brute force
    let stack1 = [curr]
    let stack2 = []
    let res = []

    while(stack1.length > 0){
        let node = stack1.pop()
        stack2.push(node)
        if(node.left) stack1.push(node.left)
        if(node.right) stack1.push(node.right)
    }
    while(stack2.length > 0){
        res.push(stack2.pop().value)
    }

}

postOrderTraversal()

function levelOrderTraversal(){
    let root = makeTree()

    //recurssion
    let result = []
    function levelorder(node, level){
        if(!node) return;
        if (!result[level]) result[level] = []
        result[level].push(node.value)

        levelorder(node.left, level + 1)
        levelorder(node.right, level + 1)
        
    }
    levelorder(root, 0)

    //brute force
    let queue = [root]
    let res = []
    while(queue.length > 0){
        let queueSize = queue.length;
        let level = []

        for(let i = 0; i<queueSize; i++){
            let node = queue.shift()
            level.push(node.value)

            if(node.left) queue.push(node.left)
            if(node.right) queue.push(node.right)
        }
        res.push(level)
    }
    return res
}

levelOrderTraversal()

function findMaximumDepth(){
    let curr = makeTree()

    let stack = [[curr, 1]]
    let maxlen = 0
    while(stack.length > 0){
        let [node, length] = stack.pop()
        maxlen = Math.max(length, maxlen)

        if(node.left) stack.push([node.left, length + 1])
        if(node.right) stack.push([node.right, length + 1])
    }
return maxlen
}
findMaximumDepth()

function findMinDepth(){
    //so here we are going to use the que to track the all the child 
    // if any of node does not have the left and right return depth

    let root = makeTree()
    let queue = [[root, 1]]

    while(queue.length > 0){
        
        let [node, length] = queue.shift();
        if(!node.left && !node.right) return length;

        if(node.left) queue.push([node.left, length+1])
        if(node.right) queue.push([node.right, length+1])
    }
}

findMinDepth()

function diameterOfTree(){
    let tree = makeTree()
    let res = 0

    function depth(root){
        if(!root) return 0

        let left = depth(root.left)
        let right = depth(root.right)

        res = Math.max(res, left+right)
        return 1+ Math.max(left, right)
    }
    depth(tree)
    return res
}
diameterOfTree()

function balanceBinaryTree(){
    //here we are going to check any subtrees of heights are not more taht 1 difference of left and right
    let root = makeTree()
    function balance(root){
        if(!root) return [true, 0];

        let left = balance(root.left)
        let right = balance(root.right)

        let balanced = (left[0] && right[0] && Math.abs(left[1] - right[1] <= 1)) 
        return [balanced, 1 + Math.max(left[1], right[1])]
    }
    let x = balance(root)
 console.log("Is Balanced:", x[0], "Height:", x[1]);
}
balanceBinaryTree()

function symmetric(){
    // let root = makeTree()
    let n1 = new Tree(1)
    let n2 = new Tree(2)
    let n3 = new Tree(2)
    let n4 = new Tree(4)
    let n5 = new Tree(5)
    let n6 = new Tree(4)
    let n7 = new Tree(5)

    n1.left = n2
    n1.right = n3
    n2.left = n4
    n2.right = n5
    n3.left = n6
    n3.right = n7

    let root = n1

    let left = [root.left]
    let right = [root.right]
    let returnVal = true

    while(left.length > 0 && right.length > 0){
        let leftNode = left.pop();
        let rightNode = right.pop();

        if(!leftNode && !rightNode) continue;
        if (!leftNode || !rightNode || leftNode.value !== rightNode.value) {
            return false;
        }

        // push children in mirror order
        left.push(leftNode.left);
        right.push(rightNode.right);

        left.push(leftNode.right);
        right.push(rightNode.left);
    }
}

symmetric()

function findTragetSum(){
    let root = makeTree()

    let stack = [[root, root.value]]
    let target = 18
    while(stack.length > 0){
        let length = stack.length

        for(let i = 0; i< length; i++){
            let [curr, sum] = stack.pop()
            if(sum == target && !curr.left && !curr.right) return true
            if(curr.left) stack.push([curr.left, sum + curr.left.value])
            if(curr.right) stack.push([curr.right, sum + curr.right.value])
        }
       
    }
}

findTragetSum()

function findLCA(){
    let root = makeTree()

    let stack = [root]
    let p = 5
    let q = 3

    while(stack.length > 0){
        let curr = stack.pop();
        if(p < curr.value && q < curr.value){
            stack.push(curr.left)
        }else if(p > curr.value && q > curr.value){
            stack.push(curr.right)
        }else{
            return 'LCA of '+(p, q) +'is'+ curr.value
        }
    }
}

findLCA()

function sortedArrayToBST(){
    let nums= [1,2,3,4,5,6,7]
    
    let mid = Math.floor((0 + nums.length - 1) / 2);
    let root = new Tree(nums[mid]);
    
      // Queue will store [node, start, end]
    let queue = [[root, 0, nums.length - 1]];

    while (queue.length) {
        let [node, start, end] = queue.shift();
        let mid = Math.floor((start + end) / 2);

        // Left child
        if (start <= mid - 1) {
            let leftMid = Math.floor((start + mid - 1) / 2);
            node.left = new Tree(nums[leftMid]);
            queue.push([node.left, start, mid - 1]);
        }

        // Right child
        if (mid + 1 <= end) {
            let rightMid = Math.floor((mid + 1 + end) / 2);
            node.right = new Tree(nums[rightMid]);
            queue.push([node.right, mid + 1, end]);
        }
  }
}

sortedArrayToBST()

function serializeBstArray(){
    let root = makeTree();

    let arr = []
    let queue = [root]

    while(queue.length){
        let curr = queue.shift()
        if(curr !== null) {
            arr.push(curr.value); 
            queue.push(curr.left)
            queue.push(curr.right)
        }else arr.push(null) 
    }
    return arr
}
serializeBstArray()

function flattenBinaryTree(){
    let root = makeTree();
    let stack = [root]
    let prev = null

    while(stack.length > 0){
       
        let curr = stack.pop()
        
        if(prev){
            prev.right = curr
            prev.left = null;
        }
        
        if(curr.right) stack.push(curr.right);
        if(curr.left) stack.push(curr.left)
        prev = curr
    }
}
flattenBinaryTree()

function findMaxPath(){
    let maxSum = 0
    let root = makeTree()
    function dfs(node) {
        if (!node) return 0;

        // compute max gain from left and right
        let leftGain = Math.max(0, dfs(node.left));
        let rightGain = Math.max(0, dfs(node.right));

        // check if path through this node is better
        let candidate = node.value + leftGain + rightGain;
        maxSum = Math.max(maxSum, candidate);

        // return one-side gain to parent
        return node.value + Math.max(leftGain, rightGain);
    }

    dfs(root);
    return maxSum;
}
findMaxPath()

function verticalOrder(){
    let root = makeTree()
    let map = new Map();
    let queue = [[root, 0]]

    while(queue.length > 0){
        let [node, col] = queue.shift()

        if(!map.has(col)) map.set(col, [])
        map.get(col).push(node.value)
        
        if(node.left) queue.push([node.left, col-1]);
        if(node.right) queue.push([node.right, col+1])
    }
    console.log(map)
    let sorted = [...map.keys()].sort((a, b)=> a - b)
    return sorted.map(c => map.get(c))
}

verticalOrder()

