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

function isPairSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return true;
            }
        }
    }
    return false;
}
