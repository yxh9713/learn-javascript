/**
 * You are given a 9 x 9 Sudoku board board. A Sudoku board is valid if the following rules are followed:
 * 1. Each row must contain the digits 1-9 without duplicates.
 * 2. Each column must contain the digits 1-9 without duplicates.
 * 3. Each of the nine 3 x 3 sub-boxes of the grid must contain the digits 1-9 without duplicates.
 * 
 * Input: board =
[["1","2",".",".","3",".",".",".","."],
 ["4",".",".","5",".",".",".",".","."],
 [".","9","8",".",".",".",".",".","3"],
 ["5",".",".",".","6",".",".",".","4"],
 [".",".",".","8",".","3",".",".","5"],
 ["7",".",".",".","2",".",".",".","6"],
 [".",".",".",".",".",".","2",".","."],
 [".",".",".","4","1","9",".",".","8"],
 [".",".",".",".","8",".",".","7","9"]]
 * Output: true
 */

 function isValidSudoku(board) {
    const rowCount = Array.from({length: board.length}, () => [])
    const colCount = Array.from({length: board.length}, () => [])
    const boxCount = Array.from({length: board.length}, () => [])
    for (let i = 0 ; i < board.length ; i++) {
        const row = board[i]

        for (j = 0 ; j < row.length ; j++) {
            const str = board[i][j]
            const boxIndex = 3 * Math.floor(i/3) + Math.floor(j/3)
            if (str !== ".") {
                if (rowCount[i].includes(str) || colCount[j].includes(str) || boxCount[boxIndex].includes(str)) {
                    return false
                }
                rowCount[i].push(str)
                colCount[j].push(str)
                boxCount[boxIndex].push(str)
            }
        }
    }

    // console.log({rowCount, colCount, boxCount})
    return true
 }

 const m = [
    ["1","2",".",".","3",".",".",".","."],
    ["4",".",".","5",".",".",".",".","."],
    [".","9","8",".",".",".",".",".","3"],
    ["5",".",".",".","6",".",".",".","4"],
    [".",".",".","8",".","3",".",".","5"],
    ["7",".",".",".","2",".",".",".","6"],
    [".",".",".",".",".",".","2",".","."],
    [".",".",".","4","1","9",".",".","8"],
    [".",".",".",".","8",".",".","7","9"]];

 console.log(isValidSudoku(m))