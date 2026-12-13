'use strict';

const Deque = require('./Deque.js');

module.exports = class Queue {
  #items = new Deque();

  get size() {
    return this.#items.size;
  }

  enqueue(value) {
    return this.#items.pushBack(value);
  }

  dequeue() {
    return this.#items.popFront();
  }

  peek() {
    return this.#items.peekFront();
  }

  isEmpty() {
    return this.#items.isEmpty();
  }
};
