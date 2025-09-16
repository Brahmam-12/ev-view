class Tree{
    constructor(val){
        this.value = val
        this.left = null
        this.right =  null
    }
}

function makeTree(){
    let n1 = new Tree(4)
    let n2 = new Tree(7)
    let n3 = new Tree(2)
    let n4 = new Tree(9)
    let n5 = new Tree(6)
    let n6 = new Tree(3)
    let n7 = new Tree(1)

    n1.left = n2
    n1.right = n3
    n2.left = n4
    n2.right = n5
    n3.left = n6
    n3.right = n7

    return n1;
}


function inorderTraversal(){
    let root = makeTree()
    let stack = []
    let res = []
    while(root || stack.length > 0){
        while(root){
            stack.push(root)
            root = root.left;
        }
        root = stack.pop()
        res.push(root.value)
        root = root.right
    }

    return res
}

function preOrderTraversal(){ //[5,3,2,4,7,6,8,9]
    //root, left, right
    let root = makeTree();//3, 2, null
    let stack = [] //5, 3, 2
    let res = [] //5, 3, 2

    while(root || stack.length > 0){
        while(root){
            res.push(root.value);
            stack.push(root)
            root = root.left
        }
        root = stack.pop()
        root = root.right
    }
    return res
}

function postOrderTraversal(){
    //[2,4,3,6,9,8,7,5] left, right, root
    let root = makeTree()
    let stack = [root] //
    let stack1 = [] //5,7, 8, 9, 6, 3,4,2

    let res = []
    while(stack.length > 0){
        let curr = stack.pop()
        stack1.push(curr)

        if(curr.left) stack.push(curr.left)
        if(curr.right) stack.push(curr.right)
    }
    while(stack1.length > 0){
        res.push(stack1.pop().value)
    }
    return res
}

function invertTree(){
    let root = makeTree();
    let stack = [root];

    while (stack.length > 0) {
        let curr = stack.pop();

        // swap left and right
        [curr.left, curr.right] = [curr.right, curr.left];

        // push children only if they exist
        if (curr.left) stack.push(curr.left);
        if (curr.right) stack.push(curr.right);
    }
    return root
}

function maximumDepth(){
    let root = makeTree();
    let depth = 0;
    let stack = [[root, 1]];

    while(stack.length > 0){
        let [curr, length] = stack.pop();

        depth = Math.max(depth, length)

        if(curr.left) stack.push([curr.left, length+1]);
        if(curr.right) stack.push([curr.right, length+1]);
    }
    return depth;
}

function minimumDepth(){
    let root = makeTree();
    let stack = [[root, 1]];

    while(stack.lenghth > 0){
        let [curr, length] = stack.shift();
        if(!curr.left && !curr.right) return length

        if(curr.left) stack.push([curr.left, length+1]);
        if(curr.right) stack.push([curr.right, length+1]);    
    }
}


function depthOfBinaryTree(){
    let root = makeTree()
    let maxDiameter = 0

    function dfs(root){
        if(!root) return 0;

        let leftHeight = dfs(root.left)
        let rightHeight = dfs(root.right)

        maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight)
        return 1 + Math.max(leftHeight, rightHeight)
    }
    dfs(root)
}

function symmetric(){
    let root = makeTree();

    function isMirror(left, right){
        if (!left && !right) return true; 
        if (!left || !right || left.value !== right.value)return false
        

        return isMirror(left.left, right.right) && isMirror(left.right, right.left)
        
    }
    isMirror(root.left, root.right)
}
symmetric()

function targetSum(){
    let root = makeTree()
    let target = 9;

    function findtarget(node, res=0){
        if(!node) return false;
        res = res + node.value;
        if(res == target) return true;

        if(!node.left && !node.right) return false;

    return findtarget(node.left, res)
        || findtarget(node.right, res)
    }
    return findtarget(root)
}
targetSum()

function sortedArrBST(){
    let arr = [-10, -3, 0, 5, 9]
    function dfs(arr, tree= null){
        if(arr.length ==0) return null
        let mid = Math.floor(arr.length/2);
        tree = new Tree(arr[mid])
        tree.left = dfs(arr.slice(0, mid));
        tree.right = dfs(arr.slice(mid + 1));

        return tree

    }
    dfs(arr)
}
sortedArrBST()

function findAncestors(){
    let root = makeTree();
    let stack = [root];

    let p = 2;
    let q = 8;

    while(stack.length>0){
        let curr = stack.pop();
        if(p < curr.value && q< curr.value){
            stack.push(curr.left)
        }else if(p > curr.value && q > curr.value){
            stack.push(curr.right)
        }else{
            return `Found LCA here ${curr.value}`
        }
    }
    return 'Not Found'
}

function serialize(){
    
}