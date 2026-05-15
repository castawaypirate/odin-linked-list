import Node from "./node.js";

export default class LinkedList {
  _size;
  _head;
  _tail;
  constructor() {
    this._head = undefined;
    this._tail = undefined;
    this._size = 0;
  }

  append(value, nextNode = null) {
    if (nextNode === null) {
      nextNode = this._head;
    }
    if (!nextNode) {
      let temp = new Node(value);
      this._head = temp;
      this._tail = temp;
      this._size++;
      return;
    } else if (!nextNode.nextNode) {
      let temp = new Node(value);
      nextNode.nextNode = temp;
      this._tail = nextNode.nextNode;
      this._size++;
      return;
    } else if (nextNode.nextNode) {
      this.append(value, nextNode.nextNode);
    }
  }

  prepend(value) {
    let temp = new Node(value);
    temp.nextNode = this._head;
    this._head = temp;
    this._size++;
  }

  size() {
    return this._size;
  }

  head() {
    if (this._head) {
      return this._head.value;
    }
    return;
  }

  tail() {
    if (this._tail) {
      return this._tail.value;
    }
    return;
  }

  at(index) {
    if (index > this._size - 1 || index < 0) {
      return;
    }
    let temp = this._head;
    for (let i = 0; i <= index; i++) {
      if (i === index) {
        return temp.value;
      }
      temp = temp.nextNode;
    }
  }

  pop() {
    if (!this._head) {
      return;
    }
    let tempValue = this._head.value;
    if (this._size === 1) {
      this._head = undefined;
      this._tail = undefined;
    } else {
      this._head = this._head.nextNode;
    }
    this._size--;
    return tempValue;
  }

  contains(value) {
    let temp = this._head;
    for (let i = 0; i < this._size; i++) {
      if (temp.value === value) {
        return true;
      }
      temp = temp.nextNode;
    }
    return false;
  }

  findIndex(value) {
    let temp = this._head;
    for (let i = 0; i < this._size; i++) {
      if (temp.value === value) {
        return i;
      }
      temp = temp.nextNode;
    }
    return -1;
  }

  insertAt(index, ...values) {
    if (index > this._size || index < 0) {
      throw new RangeError("Out of bounds");
    }
    let temp = this._head;
    for (let i = 0; i < index - 1; i++) {
      temp = temp.nextNode;
    }
    if (temp) {
      // insert at the start of the list with elements in the list
      if (index === 0) {
        let tempTail = this._tail;
        this._head = undefined;
        for (let v of values) {
          this.append(v);
        }
        this._tail.nextNode = temp;
        this._tail = tempTail;
      }
      // insert at the end of list with elements in the list
      else if (index === this._size) {
        let tempNext = temp.nextNode;
        temp.nextNode = null;
        for (let v of values) {
          this.append(v);
        }
        this._tail.nextNode = tempNext;
      }
      // insert at the middle of list with elements in the list
      else {
        let tempTail = this._tail;
        let tempNext = temp.nextNode;
        temp.nextNode = null;
        for (let v of values) {
          this.append(v);
        }
        this._tail.nextNode = tempNext;
        this._tail = tempTail;
      }
    } else {
      // insert elements with no elements in the list
      for (let v of values) {
        this.append(v);
      }
    }
  }

  removeAt(index) {
    if (index >= this._size || index < 0) {
      throw new RangeError("Out of bounds");
    }
    if (index === 0) {
      if (!this._head.nextNode) {
        this._head = undefined;
        this._tail = undefined;
        this._size = 0;
      } else {
        this._head = this._head.nextNode;
        this._size--;
      }
    } else {
      let temp = this._head;
      let prev;
      for (let i = 0; i <= index; i++) {
        if (i === index) {
          break;
        }
        prev = temp;
        temp = temp.nextNode;
      }
      if (temp === this._tail) {
        prev.nextNode = null;
        this._tail = prev;
      } else {
        prev.nextNode = temp.nextNode;
      }
      this._size--;
    }
  }

  toString(nextNode = null, str = "") {
    if (!this._head) {
      return str;
    }

    if (nextNode === null && str !== "") {
      return str + "null";
    } else if (nextNode === null && str === "") {
      nextNode = this._head;
      str = `( ${nextNode.value} ) -> `;
      return this.toString(nextNode.nextNode, str);
    } else if (nextNode !== null && str !== "") {
      str += `( ${nextNode.value} ) -> `;
      return this.toString(nextNode.nextNode, str);
    }
  }
}
