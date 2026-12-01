/**
 * Given an integer array nums, find all unique triplets [nums[i], nums[j], nums[k]] such that i, j, and k are distinct indices, and the sum of nums[i], nums[j], and nums[k] equals zero. 
 * Ensure that the resulting list does not contain any duplicate triplets.
 * 
 * Example:
 * Input: nums = [-1,0,1,2,-1,-4]
 * Output: [[-1,-1,2],[-1,0,1]]
 * 
 * Input: nums = [0,1,1]
 * Output: []
 * 
 * Input: nums = [0,0,0]
 * Output: [[0,0,0]]
 */

function threeSum(nums) {
    const sorted = nums.sort((a,b) => a - b)
    const result = []
    
    for (let i = 0 ; i < sorted.length - 2 ; i++) {
        // check duplicated sorted[i]
        if (i > 0 && sorted[i] === sorted[i-1]) {
            continue
        }

        let left = i + 1
        let right = sorted.length - 1

        const diff = 0 - sorted[i]
        while (left < right) {
            const sum = sorted[left] + sorted[right]
            if (sum === diff) {
                result.push([sorted[i],sorted[left],sorted[right]])
                while (left < right && sorted[left] === sorted[left+1])
                    left += 1
                while (left < right && sorted[right] === sorted[right-1])
                    right -= 1
                left += 1
                right -= 1
            } else if (sum < diff) {
                left += 1
            } else {
                right -= 1
            }
        }
    }

    return result
}

console.log(threeSum([0,0,0]))