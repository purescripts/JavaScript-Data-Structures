'use strict';

module.exports = class Deque {
  #items = new Map();
  #start = 0;
  #end = 0;

  get size() {
    return this.#items.size;
  }

  pushFront(value) {
    this.#items.set(--this.#start, value);
    return this.size;
  }

  pushBack(value) {
    this.#items.set(this.#end++, value);
    return this.size;
  }

  popFront() {
    if (this.isEmpty()) return undefined;
    return this.#remove(this.#start++);
  }

  popBack() {
    if (this.isEmpty()) return undefined;
    return this.#remove(--this.#end);
  }

  #remove(index) {
    const value = this.#items.get(index);
    this.#items.delete(index);
    if (this.isEmpty()) {
      this.#start = 0;
      this.#end = 0;
    }
    return value;
  }

  peekFront() {
    return this.#items.get(this.#start);
  }

  peekBack() {
    return this.#items.get(this.#end - 1);
  }

  isEmpty() {
    return this.size === 0;
  }
};
