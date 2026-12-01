/**
 * Problem: Two Sum
 * Given a sorted array of integers nums, determine if there exists a pair of numbers that sum to a given target.
 * 
 * Example:
 * Input: nums = [1,3,4,6,8,10,13], target = 13
 * Output: True (3 + 10 = 13)
 * Input: nums = [1,3,4,6,8,10,13], target = 6
 * Output: False
 */

function twoSum(nums, target) {
    let left = 0
    let right = nums.length - 1

    while (left < right) {
        const sum = nums[left] + nums[right]
        if (sum === target) {
            return true
        } else if (sum > target) {
            right -= 1
        } else {
            left += 1
        }
    }

    return false
}
// console.log(twoSum([1,3,4,6,8,10,13], 6))

/**
 * Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
 * Assume that each input would have exactly one solution, and you may not use the same element twice.
 * 
 * Input: nums = [2,7,11,15], target = 9
 * Output: [0,1]
 * 
 * Input: nums = [3,2,4], target = 6
 * Output: [1,2]
 * 
 * Input: nums = [3,3], target = 6
 * Output: [0,1]
 */

function twoSumNotSorted(nums, target) {
    const seen = new Map()
    for (let i = 0 ; i < nums.length ; i++) {
        const diff = target - nums[i]
        if (seen.get(nums[i]) !== undefined) {
            return [seen.get(nums[i]), i]
        } else {
            // key: the value we want to find in the future
            // value: the index of current value
            seen.set(diff, i)
        }
    }

    return []
}

console.log(twoSumNotSorted([3,2,4], 6))