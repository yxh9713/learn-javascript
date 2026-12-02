/**
 * Given an integer array nums and an integer k, return the k most frequent elements within the array.
 * 給定一個陣列與一個整數 k，找出陣列中出現次數最多的前 k 個元素
 * 
 * Input: nums = [1,2,2,3,3,3], k = 2
 * Output: [2,3]
 * 
 * Input: nums = [7,7], k = 1
 * Output: [7]
 * 
 */

function topKFrequent(nums, k) {
    const count = new Map()
    for (let num of nums) {
        count.set(num, (count.get(num) || 0) + 1)
    }

    return [...count] // destructuring array
        .sort((a,b) => b[1] - a[1]) // sort by count desc
        .slice(0, k) // get first k items
        .map((item) => item[0]) // return number
}

console.log(topKFrequent([1,2,2,3,3,3,3], 2))