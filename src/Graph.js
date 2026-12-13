'use strict';

module.exports = class Graph {
  #adjacency = new Map();

  get size() {
    return this.#adjacency.size;
  }

  addVertex(vertex) {
    if (this.#adjacency.has(vertex)) return false;
    this.#adjacency.set(vertex, new Set());
    return true;
  }

  hasVertex(vertex) {
    return this.#adjacency.has(vertex);
  }

  addEdge(left, right) {
    this.addVertex(left);
    this.addVertex(right);
    if (this.hasEdge(left, right)) return false;
    this.#adjacency.get(left).add(right);
    this.#adjacency.get(right).add(left);
    return true;
  }

  hasEdge(left, right) {
    return this.#adjacency.get(left)?.has(right) ?? false;
  }

  removeEdge(left, right) {
    if (!this.hasEdge(left, right)) return false;
    this.#adjacency.get(left).delete(right);
    this.#adjacency.get(right).delete(left);
    return true;
  }

  removeVertex(vertex) {
    const neighbors = this.#adjacency.get(vertex);
    if (!neighbors) return false;
    for (const neighbor of neighbors) {
      this.#adjacency.get(neighbor).delete(vertex);
    }
    return this.#adjacency.delete(vertex);
  }

  neighbors(vertex) {
    return Array.from(this.#adjacency.get(vertex) ?? []);
  }
};
