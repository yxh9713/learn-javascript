/**
 * Given an integer array nums, return an array output where output[i] is the product of all the elements of nums except nums[i].
 * 
 * Input: nums = [1,2,4,6]
 * Output: [48,24,12,8]
 * 
 * Input: nums = [-1,0,1,2,3]
 * Output: [0,-6,0,0,0]
 */

function productExceptSelf(nums) {
    const preProduct = [nums[0]]
    const postProduct = Array(nums.length)
    const output = []

    for (let i = 1 ; i < nums.length ; i++) {
        preProduct.push(preProduct[i-1] * nums[i])
    }
    for (let j = nums.length - 1 ; j >= 0 ; j--) {
        const value = (j === nums.length - 1) ? nums[nums.length - 1] : postProduct[j+1] * nums[j]
        postProduct[j] = value
    }

    for (let k = 0 ; k < nums.length ; k++) {
        let value = 1
        if (preProduct[k-1] !== undefined && postProduct[k+1] !== undefined) {
            value = preProduct[k-1] * postProduct[k+1]
        } else if (postProduct[k+1] !== undefined) {
            value = postProduct[k+1]
        } else {
            value = preProduct[k-1]
        }
        output.push(value)
    }
    // console.log({preProduct, postProduct, output})
    return output

}

productExceptSelf([-1,0,1,2,3])