class Solution {
    func rotate(_ matrix: inout [[Int]]) {
        matrix.reverse()
        for i in matrix.indices {
            for j in 0..<i {
                let value = matrix[i][j]
                matrix[i][j] = matrix[j][i]
                matrix[j][i] = value
            }
        }
    }
}
