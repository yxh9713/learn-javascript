
function longestConsecutive(nums) {
    const s = new Set(nums)
    let maxCount = 0 
    s.forEach((item) => {
        // console.log(item, s.has(item-1))

        if (!s.has(item-1)) {
            let count = 1
            while (s.has(item + 1)) {
                count += 1
                item += 1
                // console.log({item, count})
            }

            maxCount = Math.max(count, maxCount)
        }
    })

    // console.log(maxCount)
    return maxCount
    
}

longestConsecutive([0,3,2,5,4,6,1,1])