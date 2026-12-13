# @purescripts/data-structures

Nine JavaScript data structures for Node.js 18 and later, with no runtime dependencies.

## Install

```sh
npm install @purescripts/data-structures
```

To install from a source checkout, run `npm pack` there and install the generated tarball.

```sh
npm pack
npm install /path/to/purescripts-data-structures-1.1.0.tgz
```

## Use

```js
const { Queue, BinarySearchTree } = require('@purescripts/data-structures');

const queue = new Queue();
queue.enqueue('first');
queue.enqueue('second');
queue.dequeue(); // 'first'

const tree = new BinarySearchTree();
for (const value of [4, 2, 6, 3]) tree.add(value);
tree.inOrder(); // [2, 3, 4, 6]
```

Named imports work in Node.js ES modules.

```js
import { Graph, MinHeap } from '@purescripts/data-structures';
```

TypeScript declarations are included. Supply a type argument to describe the values a structure stores.

```ts
import { Queue } from '@purescripts/data-structures';

const queue = new Queue<string>();
queue.enqueue('first');
const next = queue.dequeue(); // string | undefined
```

## API

| Export | Methods and properties |
| --- | --- |
| `LinkedList` | `add(value)`, `addOrder(value)`, `remove(value)`, `removeIdx(index)`, `indexOf(value)`, `contains(value)`, `clear()`, `isEmpty()`, `size()`, `printList()` |
| `BinarySearchTree` | `add(value)`, `contains(value)`, `inOrder()`, `preOrder()`, `postOrder()`, `root`, `size` |
| `Stack` | `push(value)`, `pop()`, `peek()`, `isEmpty()`, `size` |
| `Queue` | `enqueue(value)`, `dequeue()`, `peek()`, `isEmpty()`, `size` |
| `Deque` | `pushFront(value)`, `pushBack(value)`, `popFront()`, `popBack()`, `peekFront()`, `peekBack()`, `isEmpty()`, `size` |
| `MinHeap` | `new MinHeap(compare?)`, `push(value)`, `pop()`, `peek()`, `isEmpty()`, `size` |
| `Trie` | `add(word)`, `has(word)`, `startsWith(prefix)`, `size` |
| `Graph` | `addVertex(vertex)`, `hasVertex(vertex)`, `removeVertex(vertex)`, `addEdge(a, b)`, `hasEdge(a, b)`, `removeEdge(a, b)`, `neighbors(vertex)`, `size` |
| `UnionFind` | `add(value)`, `has(value)`, `find(value)`, `connected(a, b)`, `union(a, b)`, `size`, `componentCount` |

- `LinkedList.printList()` and the three tree traversals return arrays.
- `LinkedList.addOrder()` inserts into an already sorted list. The binary search tree accepts duplicates and places them on the left.
- Stack, queue, deque, and heap insertion methods return the new size. Their removal and peek methods return `undefined` when empty.
- The heap defaults to JavaScript's relational ordering. A custom comparator should return a negative number, zero, or a positive number for lower, equal, or higher priority order respectively.
- The trie stores case-sensitive strings. `add()` returns whether a word was newly inserted.
- The graph is undirected. Adding an edge creates any missing endpoints. Add and remove methods return whether the graph changed. `size` counts vertices, and `neighbors()` returns an array in insertion order.
- Union-find tracks disjoint groups. `union(a, b)` adds any missing values and returns whether two groups merged. `find(value)` returns a group representative, or `undefined` for an absent value. The representative can change after a merge. Use `has()` to check membership and `connected()` to test whether two values share a group.

Run the tests with `npm test`.

Licensed under [0BSD](LICENSE).
