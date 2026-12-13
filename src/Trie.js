'use strict';

module.exports = class Trie {
  #root = { children: new Map(), word: false };
  #size = 0;

  get size() {
    return this.#size;
  }

  add(word) {
    const node = this.#walk(word, true);
    if (node.word) return false;
    node.word = true;
    this.#size++;
    return true;
  }

  has(word) {
    return this.#walk(word)?.word ?? false;
  }

  startsWith(prefix) {
    return this.#walk(prefix) !== undefined;
  }

  #walk(text, create = false) {
    if (typeof text !== 'string') throw new TypeError('Expected a string');
    let node = this.#root;
    for (const character of text) {
      if (!node.children.has(character)) {
        if (!create) return undefined;
        node.children.set(character, { children: new Map(), word: false });
      }
      node = node.children.get(character);
    }
    return node;
  }
};
