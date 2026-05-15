import LinkedList from "./linked-list.js";

let ll = new LinkedList();

console.log("---before insertions---");
console.log("head: " + ll.head());
console.log("tail: " + ll.tail());
console.log("pop: " + ll.pop());
console.log("at 0: " + ll.at(0));
console.log("at 3: " + ll.at(3));
console.log("contains 3: " + ll.contains(3));
console.log("findIndex 3: " + ll.findIndex(3));

console.log("\n---building list---");
console.log("append test1");
ll.append("test1");

console.log("append test2");
ll.append("test2");

console.log("prepend test3");
ll.prepend("test3");

console.log("append test3");
ll.append("test3");

console.log("append test4");
ll.append("test4");

console.log("append test5");
ll.append("test5");

console.log("append test6");
ll.append("test6");

console.log(ll.toString());

console.log("\n---during insertions---");
ll.insertAt(0, 1, 3);
ll.insertAt(1, 1, 3);
console.log(ll.toString());

ll.insertAt(4, "test1.1", "test1.2");
console.log(ll.toString());

ll.insertAt(1, "test1.3", "test1.4");
console.log(ll.toString());

ll.insertAt(3, "test3.1", "test3.2");
ll.insertAt(4, "test4.1", "test4.2");

ll.insertAt(0, "test1.5", "test1.6");
console.log(ll.toString());

console.log("size: " + ll.size());
console.log("head: " + ll.head());
console.log("tail: " + ll.tail());

console.log("\n---removals---");
console.log("remove 3");
ll.removeAt(3);
console.log(ll.toString());

console.log("remove 0");
ll.removeAt(0);
console.log(ll.toString());

console.log("remove 7");
ll.removeAt(7);
console.log(ll.toString());

console.log("pop: " + ll.pop());
console.log("pop: " + ll.pop()); // Second pop from your commented code
console.log(ll.toString());

console.log("size: " + ll.size());
console.log("head: " + ll.head());
console.log("tail: " + ll.tail());

console.log("\n---after insertions---");
console.log("contains test3: " + ll.contains("test3"));
console.log("findIndex test3: " + ll.findIndex("test3"));

console.log("contains 3: " + ll.contains(3));

console.log("contains test4: " + ll.contains("test4"));
console.log("findIndex test4: " + ll.findIndex("test4"));

console.log("head: " + ll.head());
console.log("tail: " + ll.tail());

console.log("at 0: " + ll.at(0));
console.log("at 3: " + ll.at(3));
console.log("at 4: " + ll.at(4));

console.log(ll.toString());
console.log("size: " + ll.size());
