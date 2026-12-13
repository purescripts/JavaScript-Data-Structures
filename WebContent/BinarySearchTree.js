/*****************************************
 * Data Structures: Binary Search Tree
 * Author:Michael Mariano
 * Date: July 2013
 *****************************************/

function BinarySearchTree() {
	this.root = null;
	this.size = 0;
}

BinarySearchTree.prototype.add = function(value) {
	var node = { left: null, right: null, value: value };
	if (this.root === null) {
		this.root = node;
	} else {
		var current = this.root;
		while (true) {
			var side = value <= current.value ? 'left' : 'right';
			if (current[side] === null) {
				current[side] = node;
				break;
			}
			current = current[side];
		}
	}
	this.size++;
};

BinarySearchTree.prototype.contains = function(value) {
	var node = this.root;
	while (node) {
		if (node.value == value)
			return true;
		node = node.value < value ? node.right : node.left;
	}
	return false;
};

function traverseTree(root, order) {
	var values = [];
	var stack = root ? [[root, false]] : [];
	while (stack.length) {
		var entry = stack.pop();
		var node = entry[0];
		if (entry[1]) {
			values.push(node.value);
			if (typeof document !== 'undefined')
				document.write(node.value + ', ');
			continue;
		}
		if (order === 'post') stack.push([node, true]);
		if (node.right) stack.push([node.right, false]);
		if (order === 'in') stack.push([node, true]);
		if (node.left) stack.push([node.left, false]);
		if (order === 'pre') stack.push([node, true]);
	}
	return values;
}

BinarySearchTree.prototype.inOrder = function() {
	return traverseTree(this.root, 'in');
};

BinarySearchTree.prototype.preOrder = function() {
	return traverseTree(this.root, 'pre');
};

BinarySearchTree.prototype.postOrder = function() {
	return traverseTree(this.root, 'post');
};

if (typeof module !== 'undefined' && module.exports)
	module.exports = BinarySearchTree;
