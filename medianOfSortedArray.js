nums1 = [1,2,6,5,6,8,5,9,2,15,5]
nums2 = [3,4]

let result = [...nums1, ...nums2].sort((a, b)=>  a- b) //[1, 2, 3, 4, 6]

console.log(result)
if(result.length % 2 === 0){
    let mid = result.length/2
    console.log((result[mid -1] + result[mid])/2)
}
else{
    let mid = result.length/2
    console.log(result[mid-0.5])
}

