/**
 * Given an array heights where each element represents the height of a vertical line, pick two lines to act as the walls of a container. Return the maximum area (amount of water) the container can hold.
 * What is area? Width × height, where width is the distance between walls, and height is the shorter wall (water overflows at the shorter wall).
 * Example 1:
 * heights = [3, 4, 1, 2, 2, 4, 1, 3, 2]
 * Output: 21
 * 
 */

function maxArea(heights) {
    let left = 0;
    let right = heights.length - 1;
    let currentMax = 0;
    
    while (left < right) {
        let width = right - left;
        let height = Math.min(heights[left], heights[right]);
        let currentArea = width * height;
        
        currentMax = Math.max(currentMax, currentArea);
        
        if (heights[left] < heights[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return currentMax;
}

