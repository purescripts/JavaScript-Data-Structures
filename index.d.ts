interface LinkedListNode<T> {
  value: T;
  next: LinkedListNode<T> | null;
}

export class LinkedList<T = unknown> {
  head: LinkedListNode<T> | null;
  length: number;
  add(value: T): LinkedListNode<T>;
  addOrder(value: T): void;
  remove(value: T): number;
  removeIdx(index: number): number;
  indexOf(value: T): number;
  contains(value: T): boolean;
  clear(): void;
  isEmpty(): boolean;
  size(): number;
  printList(): T[];
}

interface BinarySearchTreeNode<T> {
  value: T;
  left: BinarySearchTreeNode<T> | null;
  right: BinarySearchTreeNode<T> | null;
}

export class BinarySearchTree<T = unknown> {
  root: BinarySearchTreeNode<T> | null;
  size: number;
  add(value: T): void;
  contains(value: T): boolean;
  inOrder(): T[];
  preOrder(): T[];
  postOrder(): T[];
}

export class Stack<T = unknown> {
  readonly size: number;
  push(value: T): number;
  pop(): T | undefined;
  peek(): T | undefined;
  isEmpty(): boolean;
}

export class Queue<T = unknown> {
  readonly size: number;
  enqueue(value: T): number;
  dequeue(): T | undefined;
  peek(): T | undefined;
  isEmpty(): boolean;
}

export class Deque<T = unknown> {
  readonly size: number;
  pushFront(value: T): number;
  pushBack(value: T): number;
  popFront(): T | undefined;
  popBack(): T | undefined;
  peekFront(): T | undefined;
  peekBack(): T | undefined;
  isEmpty(): boolean;
}

export class MinHeap<T = unknown> {
  constructor(compare?: (left: T, right: T) => number);
  readonly size: number;
  push(value: T): number;
  pop(): T | undefined;
  peek(): T | undefined;
  isEmpty(): boolean;
}

export class Trie {
  readonly size: number;
  add(word: string): boolean;
  has(word: string): boolean;
  startsWith(prefix: string): boolean;
}

export class Graph<T = unknown> {
  readonly size: number;
  addVertex(vertex: T): boolean;
  hasVertex(vertex: T): boolean;
  removeVertex(vertex: T): boolean;
  addEdge(left: T, right: T): boolean;
  hasEdge(left: T, right: T): boolean;
  removeEdge(left: T, right: T): boolean;
  neighbors(vertex: T): T[];
}

export class UnionFind<T = unknown> {
  readonly size: number;
  readonly componentCount: number;
  add(value: T): boolean;
  has(value: T): boolean;
  find(value: T): T | undefined;
  connected(left: T, right: T): boolean;
  union(left: T, right: T): boolean;
}
