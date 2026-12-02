/**
 * You are given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue.
 * We will use the integers 0, 1, and 2 to represent the color red, white, and blue, respectively.
 * 
 * Input: nums = [2,0,2,1,1,0]
 * Output: [0,0,1,1,2,2]
 * 
 * Input: nums = [2,0,1]
 * Output: [0,1,2]
 */

// 4 zones
// left: sorted 0
// left - i: sorted 1
// i - right: unsorted
// right: sorted 2

function sortColors (nums) {
    let left = 0
    let right = nums.length - 1
    let i = 0
    let temp = 0

    while (i <= right) {
        console.log({i, v: nums[i], left, right, n: nums})
        if (nums[i] === 0) {
            temp = nums[i]
            nums[i] = nums[left]
            nums[left] = temp
            left += 1
            i += 1
        } else if (nums[i] === 2) {
            temp = nums[i]
            nums[i] = nums[right]
            nums[right] = temp
            right -= 1
        } else {
            i += 1
        }
        console.log({i, v: nums[i], left, right, n: nums})
        console.log("----")
    }

    console.log(nums)    
};

sortColors([1,1,0])