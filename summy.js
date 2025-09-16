

// traversal(root)
//inoder traversal left-root-right

class TreeNode {
    constructor(val) {
        this.val = val
        this.left = null
        this.right = null
    }
}

let root = new TreeNode(1)
root.left = new TreeNode(2)
root.right = new TreeNode(3)
root.right.left = new TreeNode(4)
root.right.lrighteft = new TreeNode(5)

let root1 = new TreeNode(1)
root1.left = new TreeNode(2)
root1.right = new TreeNode(3)
root1.right.left = new TreeNode(4)
root1.right.lrighteft = new TreeNode(5)


function treeTraversal(node, result = []) {
    if (!node) return;

    treeTraversal(node.left, result)
    result.push(node.val)
    treeTraversal(node.right, result)
    return result
}

function checkTraversal() {
    let tree1 = treeTraversal(root)
    let tree2 = treeTraversal(root1)
    console.log(JSON.stringify(tree1) === JSON.stringify(tree2));
}

checkTraversal()
















function traversal(node, arr = []) {
    if (!node) return;

    traversal(node.left, arr)
    arr.push(node.val)
    traversal(node.right, arr)
    return arr
}

// traversal(root)