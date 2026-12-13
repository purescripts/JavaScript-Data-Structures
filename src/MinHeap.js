'use strict';

module.exports = class MinHeap {
  #items = [];
  #compare;

  constructor(compare = (left, right) => left < right ? -1 : left > right ? 1 : 0) {
    if (typeof compare !== 'function') throw new TypeError('Expected a comparator function');
    this.#compare = compare;
  }

  get size() {
    return this.#items.length;
  }

  push(value) {
    const items = this.#items;
    let target = items.length;
    while (target > 0) {
      const parent = Math.floor((target - 1) / 2);
      if (this.#compare(value, items[parent]) >= 0) break;
      target = parent;
    }

    for (let index = items.length; index > target;) {
      const parent = Math.floor((index - 1) / 2);
      items[index] = items[parent];
      index = parent;
    }
    items[target] = value;
    return this.size;
  }

  pop() {
    if (this.size <= 1) return this.#items.pop();

    const items = this.#items;
    const minimum = items[0];
    const lastIndex = items.length - 1;
    const last = items[lastIndex];
    const path = [];
    let index = 0;

    while (index * 2 + 1 < lastIndex) {
      let child = index * 2 + 1;
      const right = child + 1;
      if (right < lastIndex && this.#compare(items[right], items[child]) < 0) {
        child = right;
      }
      if (this.#compare(last, items[child]) <= 0) break;
      path.push(child);
      index = child;
    }

    items.pop();
    index = 0;
    for (const child of path) {
      items[index] = items[child];
      index = child;
    }
    items[index] = last;
    return minimum;
  }

  peek() {
    return this.#items[0];
  }

  isEmpty() {
    return this.size === 0;
  }
};
