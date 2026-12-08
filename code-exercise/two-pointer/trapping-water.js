/**
 * 
 * 
 * Input: nums = [3, 4, 1, 2, 2, 5, 1, 0, 2]
 * Output: 10
 */


function trappingWater(height) {
    let left = 0
    let right = height.length - 1
    let leftMax = height[0]
    let rightMax = height[height.length - 1]
    let count = 0

    while (left <= right) {
        
        if (leftMax < rightMax) {
            if (leftMax - height[left] > 0) {
                console.log('diff ', leftMax - height[left])
                count += leftMax - height[left]
            } else {
                leftMax = height[left]
            }

            left += 1
        } else {
            if (rightMax - height[right] > 0) {
                count += rightMax - height[right]
            } else {
                rightMax = height[right]
            }
            right -= 1
        }
    }

    return count
}

console.log(trappingWater([3, 4, 1, 2, 2, 5, 1, 0, 2]))