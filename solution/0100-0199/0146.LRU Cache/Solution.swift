final class LRUCache {
    private final class Node {
        let key: Int
        var value: Int
        weak var prev: Node?
        var next: Node?

        init(_ key: Int, _ value: Int) {
            self.key = key
            self.value = value
        }
    }

    private let capacity: Int
    private var nodes = [Int: Node]()
    private let head = Node(0, 0)
    private let tail = Node(0, 0)

    init(_ capacity: Int) {
        self.capacity = capacity
        head.next = tail
        tail.prev = head
    }

    func get(_ key: Int) -> Int {
        guard let node = nodes[key] else { return -1 }
        moveToFront(node)
        return node.value
    }

    func put(_ key: Int, _ value: Int) {
        if let node = nodes[key] {
            node.value = value
            moveToFront(node)
            return
        }

        let node = Node(key, value)
        nodes[key] = node
        moveToFront(node)
        if nodes.count > capacity, let oldest = tail.prev {
            unlink(oldest)
            nodes[oldest.key] = nil
        }
    }

    private func unlink(_ node: Node) {
        node.prev?.next = node.next
        node.next?.prev = node.prev
    }

    private func moveToFront(_ node: Node) {
        if head.next === node { return }
        unlink(node)
        node.prev = head
        node.next = head.next
        head.next?.prev = node
        head.next = node
    }
}
