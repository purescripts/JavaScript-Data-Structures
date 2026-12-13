'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { LinkedList, BinarySearchTree, Stack, Queue, Deque, MinHeap, Trie, Graph, UnionFind } = require('..');

test('linked list keeps sorted insertions and handles empty removals', () => {
  const list = new LinkedList();
  assert.equal(list.removeIdx(0), -1);
  for (const value of [5, 1, 3]) list.addOrder(value);
  list.add(8);
  assert.equal(list.removeIdx(2), 2);
  assert.equal(list.contains(3), true);
  assert.equal(list.size(), 3);
  assert.deepEqual(list.printList(), [1, 3, 8]);
});

test('search trees retain independent roots and return the three traversal orders', () => {
  const tree = new BinarySearchTree();
  const other = new BinarySearchTree();
  for (const value of [4, 2, 6, 2, 5]) tree.add(value);
  other.add(1);
  assert.equal(tree.size, 5);
  assert.equal(other.size, 1);
  assert.equal(other.contains(4), false);
  assert.equal(tree.contains(5), true);
  assert.deepEqual(tree.inOrder(), [2, 2, 4, 5, 6]);
  assert.deepEqual(tree.preOrder(), [4, 2, 2, 6, 5]);
  assert.deepEqual(tree.postOrder(), [2, 2, 5, 6, 4]);
});

test('stack uses last-in, first-out order', () => {
  const stack = new Stack();
  assert.equal(stack.pop(), undefined);
  stack.push('a');
  assert.equal(stack.push('b'), 2);
  assert.equal(stack.peek(), 'b');
  assert.deepEqual([stack.pop(), stack.pop()], ['b', 'a']);
  assert.equal(stack.isEmpty(), true);
});

test('queue uses first-in, first-out order across refills', () => {
  const queue = new Queue();
  for (let round = 0; round < 2; round++) {
    queue.enqueue('a');
    assert.equal(queue.enqueue('b'), 2);
    assert.equal(queue.peek(), 'a');
    assert.deepEqual([queue.dequeue(), queue.dequeue()], ['a', 'b']);
    assert.equal(queue.isEmpty(), true);
    assert.equal(queue.dequeue(), undefined);
  }
});

test('deque supports interleaving operations at both ends', () => {
  const deque = new Deque();
  deque.pushBack(2);
  deque.pushFront(1);
  deque.pushBack(3);
  assert.equal(deque.popFront(), 1);
  assert.equal(deque.peekFront(), 2);
  assert.equal(deque.peekBack(), 3);
  assert.equal(deque.popBack(), 3);
  assert.equal(deque.popBack(), 2);
  assert.equal(deque.popFront(), undefined);
  assert.equal(deque.peekBack(), undefined);
});

test('min heap orders duplicates and accepts custom comparators', () => {
  const heap = new MinHeap();
  for (const value of [7, 1, 4, 0, 3, 1, -2]) heap.push(value);
  assert.equal(heap.peek(), -2);
  const sorted = [];
  while (!heap.isEmpty()) sorted.push(heap.pop());
  assert.deepEqual(sorted, [-2, 0, 1, 1, 3, 4, 7]);
  assert.equal(heap.pop(), undefined);

  const custom = new MinHeap((left, right) => left.rank - right.rank);
  custom.push({ rank: 3 });
  custom.push({ rank: 1 });
  assert.deepEqual(custom.pop(), { rank: 1 });
});

test('min heap preserves its contents if a comparator throws', () => {
  let fail = false;
  const heap = new MinHeap((left, right) => {
    if (fail) throw new Error('comparison failed');
    return left - right;
  });
  for (const value of [1, 2, 3]) heap.push(value);
  fail = true;
  assert.throws(() => heap.push(0), /comparison failed/);
  assert.throws(() => heap.pop(), /comparison failed/);
  fail = false;
  assert.equal(heap.size, 3);
  assert.deepEqual([heap.pop(), heap.pop(), heap.pop()], [1, 2, 3]);
});

test('trie distinguishes words from prefixes', () => {
  const trie = new Trie();
  assert.equal(trie.add('🌱seed'), true);
  assert.equal(trie.add('🌱seed'), false);
  assert.equal(trie.has('🌱seed'), true);
  assert.equal(trie.has('🌱'), false);
  assert.equal(trie.startsWith('🌱'), true);
  assert.equal(trie.startsWith('🌲'), false);
  assert.equal(trie.size, 1);
});

test('graph keeps undirected edges consistent when vertices are removed', () => {
  const graph = new Graph();
  assert.equal(graph.addVertex('a'), true);
  assert.equal(graph.addEdge('a', 'b'), true);
  assert.equal(graph.addEdge('b', 'a'), false);
  assert.equal(graph.addEdge('a', 'a'), true);
  assert.equal(graph.hasEdge('b', 'a'), true);
  assert.deepEqual(graph.neighbors('a'), ['b', 'a']);
  assert.equal(graph.removeEdge('a', 'b'), true);
  assert.deepEqual(graph.neighbors('b'), []);
  graph.addEdge('a', 'b');
  assert.equal(graph.removeVertex('a'), true);
  assert.equal(graph.hasVertex('a'), false);
  assert.deepEqual(graph.neighbors('b'), []);
  assert.equal(graph.size, 1);
});

test('union-find tracks transitive connections and counts distinct groups', () => {
  const groups = new UnionFind();
  assert.equal(groups.componentCount, 0);
  assert.equal(groups.find('missing'), undefined);
  assert.equal(groups.connected('missing', 'missing'), false);

  assert.equal(groups.add('a'), true);
  assert.equal(groups.add('a'), false);
  assert.equal(groups.union('b', 'c'), true);
  assert.equal(groups.connected('a', 'c'), false);
  assert.equal(groups.componentCount, 2);
  assert.equal(groups.union('a', 'b'), true);
  assert.equal(groups.union('c', 'a'), false);
  assert.equal(groups.connected('a', 'c'), true);
  assert.equal(groups.find('a'), groups.find('c'));
  assert.equal(groups.size, 3);
  assert.equal(groups.componentCount, 1);
});

test('union-find accepts arbitrary Map keys, including undefined and NaN', () => {
  const groups = new UnionFind();
  const object = {};
  assert.equal(groups.union(undefined, NaN), true);
  assert.equal(groups.union(object, NaN), true);
  assert.equal(groups.union(NaN, NaN), false);
  assert.equal(groups.connected(object, undefined), true);
  assert.equal(groups.connected({}, undefined), false);
  assert.equal(groups.has(undefined), true);
  assert.equal(groups.size, 3);
  assert.equal(groups.componentCount, 1);
});
