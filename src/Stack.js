'use strict';

module.exports = class Stack {
  #items = [];

  get size() {
    return this.#items.length;
  }

  push(value) {
    return this.#items.push(value);
  }

  pop() {
    return this.#items.pop();
  }

  peek() {
    return this.#items.at(-1);
  }

  isEmpty() {
    return this.size === 0;
  }
};
