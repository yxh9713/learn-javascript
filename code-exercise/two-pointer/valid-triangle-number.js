/**
 * Count the number of triplets in an array nums of non-negative integers that could form the sides of a triangle.
 * For three sides to form a valid triangle, all three of these conditions must hold: (a + b > c), (a + c > b), and (b + c > a), where (a), (b), and (c) are the side lengths. 
 * 
 * Input: nums = [2,2,3,4]
 * Output: 3
 * 
 * Input: nums = [4,2,3,4]
 * Output: 4
 * 
 * Input: nums = [11,4,9,6,15,18]
 * Output: 10
 * 
*/

function triangleNumber(nums) {
    if (nums.length < 3) {
        return 0
    }
    const sorted = nums.sort((a,b) => a - b)
    let count = 0
    for (let i = sorted.length - 1 ; i >= 2 ; i-- ) {
        let left = 0
        let right = i - 1
        while (left < right) {
            const shortSum = sorted[left] + sorted[right]
            if (shortSum > sorted[i]) {
                count += right - left
                right -= 1
            } else {
                left += 1
            }
        }
    }

    // console.log(count)
    return count
}

triangleNumber([2,2,3,4])

