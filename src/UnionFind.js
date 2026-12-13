'use strict';

module.exports = class UnionFind {
  #nodes = new Map();
  #componentCount = 0;

  get size() {
    return this.#nodes.size;
  }

  get componentCount() {
    return this.#componentCount;
  }

  add(value) {
    if (this.has(value)) return false;

    const node = { value, parent: null, size: 1 };
    node.parent = node;
    this.#nodes.set(value, node);
    this.#componentCount++;
    return true;
  }

  has(value) {
    return this.#nodes.has(value);
  }

  find(value) {
    return this.#root(value)?.value;
  }

  connected(left, right) {
    const leftRoot = this.#root(left);
    return leftRoot !== undefined && leftRoot === this.#root(right);
  }

  union(left, right) {
    this.add(left);
    this.add(right);

    let leftRoot = this.#root(left);
    let rightRoot = this.#root(right);
    if (leftRoot === rightRoot) return false;

    if (leftRoot.size < rightRoot.size) {
      [leftRoot, rightRoot] = [rightRoot, leftRoot];
    }
    rightRoot.parent = leftRoot;
    leftRoot.size += rightRoot.size;
    this.#componentCount--;
    return true;
  }

  #root(value) {
    let node = this.#nodes.get(value);
    if (node === undefined) return undefined;

    while (node !== node.parent) {
      node.parent = node.parent.parent;
      node = node.parent;
    }
    return node;
  }
};
