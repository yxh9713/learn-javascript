/**
 * Given a string s, return true if it is a palindrome, otherwise return false.
 * A palindrome is a string that reads the same forward and backward. 
 * It is also case-insensitive and ignores all non-alphanumeric characters.
 * 
 * Input: s = "Was it a car or a cat I saw?"
 * Output: true
 * 
 * Input: s = "tab a cat"
 * Output: false
 */

function isPalindrome(s) {
    let left = 0
    let right = s.length - 1
    const regex = /^[0-9a-z]/i

    while (left < right) {
        if (!regex.test(s[left])) {
            left += 1
            continue
        }
        if (!regex.test(s[right])) {
            right -= 1
            continue
        }

        console.log({l: s[left].toLowerCase(), r: s[right].toLowerCase()})
        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false
        }

        left += 1
        right -= 1
    }

    return true
}

console.log(isPalindrome("Was it a car or a cat I saw?"))
