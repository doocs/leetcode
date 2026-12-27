class Solution {
    func isValidSudoku(_ board: [[Character]]) -> Bool {
        var rows = Array(repeating: Array(repeating: false, count: 9), count: 9)
        var cols = rows
        var boxes = rows
        for i in 0..<9 {
            for j in 0..<9 {
                guard let value = board[i][j].wholeNumberValue else { continue }
                let digit = value - 1
                let box = i / 3 * 3 + j / 3
                if rows[i][digit] || cols[j][digit] || boxes[box][digit] {
                    return false
                }
                rows[i][digit] = true
                cols[j][digit] = true
                boxes[box][digit] = true
            }
        }
        return true
    }
}
