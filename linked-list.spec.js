import LinkedList from "./linked-list";

describe("LinkedList", () => {
  let list;

  beforeEach(() => {
    list = new LinkedList();
  });

  describe("toString() - Basic formatting and empty list", () => {
    test("returns an empty string when the list is empty", () => {
      expect(list.toString()).toBe("");
    });
  });

  describe("append() and prepend()", () => {
    test("appends a node to the end of the list", () => {
      list.append("dog");
      expect(list.toString()).toBe("( dog ) -> null");

      list.append("cat");
      expect(list.toString()).toBe("( dog ) -> ( cat ) -> null");
    });

    test("prepends a node to the start of the list", () => {
      list.prepend("dog");
      list.prepend("cat");
      expect(list.toString()).toBe("( cat ) -> ( dog ) -> null");
    });

    test("works correctly when mixing append and prepend", () => {
      list.append("dog");
      list.prepend("cat");
      list.append("parrot");
      expect(list.toString()).toBe("( cat ) -> ( dog ) -> ( parrot ) -> null");
    });
  });

  describe("size()", () => {
    test("returns 0 for an empty list", () => {
      expect(list.size()).toBe(0);
    });

    test("returns the correct total number of nodes", () => {
      list.append("dog");
      list.append("cat");
      list.prepend("parrot");
      expect(list.size()).toBe(3);
    });
  });

  describe("head() and tail()", () => {
    test("returns undefined for both if the list is empty", () => {
      expect(list.head()).toBeUndefined();
      expect(list.tail()).toBeUndefined();
    });

    test("returns the value of the first node for head()", () => {
      list.append("dog");
      list.append("cat");
      expect(list.head()).toBe("dog");
    });

    test("returns the value of the final node for tail()", () => {
      list.append("dog");
      list.append("cat");
      expect(list.tail()).toBe("cat");
    });
  });

  describe("at(index)", () => {
    test("returns undefined if the list is empty or index is out of bounds", () => {
      expect(list.at(0)).toBeUndefined();
      list.append("dog");
      expect(list.at(5)).toBeUndefined();
    });

    test("returns the correct value at the given index", () => {
      list.append("dog");
      list.append("cat");
      list.append("parrot");

      expect(list.at(0)).toBe("dog");
      expect(list.at(1)).toBe("cat");
      expect(list.at(2)).toBe("parrot");
    });
  });

  describe("pop()", () => {
    test("returns undefined when popping an empty list", () => {
      expect(list.pop()).toBeUndefined();
    });

    test("removes the head node and returns its value", () => {
      list.append("dog");
      list.append("cat");

      const poppedValue = list.pop();
      expect(poppedValue).toBe("dog");
      expect(list.size()).toBe(1);
      expect(list.toString()).toBe("( cat ) -> null");
    });
  });

  describe("contains(value)", () => {
    beforeEach(() => {
      list.append("dog");
      list.append("cat");
    });

    test("returns true if the value is in the list", () => {
      expect(list.contains("cat")).toBe(true);
    });

    test("returns false if the value is not in the list", () => {
      expect(list.contains("snake")).toBe(false);
    });
  });

  describe("findIndex(value)", () => {
    beforeEach(() => {
      list.append("dog");
      list.append("cat");
      list.append("parrot");
      list.append("cat"); // duplicate for testing
    });

    test("returns the correct index of the node containing the value", () => {
      expect(list.findIndex("parrot")).toBe(2);
    });

    test("returns the index of the FIRST node if there are duplicates", () => {
      expect(list.findIndex("cat")).toBe(1);
    });

    test("returns -1 if the value cannot be found", () => {
      expect(list.findIndex("snake")).toBe(-1);
    });
  });

  describe("Extra Credit: insertAt(index, ...values)", () => {
    test("throws a RangeError if index is below 0 or above the list size", () => {
      expect(() => list.insertAt(-1, "dog")).toThrow(RangeError);
      expect(() => list.insertAt(1, "dog")).toThrow(RangeError); // Size is 0
    });

    test("inserts multiple values correctly in the middle of the list", () => {
      list.append("1");
      list.append("2");
      list.append("3");

      list.insertAt(1, "10", "11");
      expect(list.toString()).toBe(
        "( 1 ) -> ( 10 ) -> ( 11 ) -> ( 2 ) -> ( 3 ) -> null",
      );
      expect(list.size()).toBe(5);
    });

    test("inserts multiple values correctly at index 0 (prepends)", () => {
      list.append("3");

      list.insertAt(0, "1", "2");
      expect(list.toString()).toBe("( 1 ) -> ( 2 ) -> ( 3 ) -> null");
      expect(list.head()).toBe("1");
    });

    test("inserts multiple values correctly at the very end of the list (appends)", () => {
      list.append("1");
      list.append("2");

      list.insertAt(2, "3", "4");
      expect(list.toString()).toBe("( 1 ) -> ( 2 ) -> ( 3 ) -> ( 4 ) -> null");
      expect(list.tail()).toBe("4");
    });
  });

  describe("Extra Credit: removeAt(index)", () => {
    beforeEach(() => {
      list.append("dog");
      list.append("cat");
      list.append("parrot");
    });

    test("throws a RangeError if index is below 0 or greater than/equal to list size", () => {
      expect(() => list.removeAt(-1)).toThrow(RangeError);
      expect(() => list.removeAt(3)).toThrow(RangeError); // max valid index is 2
    });

    test("removes the node at the head correctly (index 0)", () => {
      list.removeAt(0);
      expect(list.toString()).toBe("( cat ) -> ( parrot ) -> null");
      expect(list.head()).toBe("cat");
      expect(list.size()).toBe(2);
    });

    test("removes the node in the middle correctly", () => {
      list.removeAt(1);
      expect(list.toString()).toBe("( dog ) -> ( parrot ) -> null");
      expect(list.size()).toBe(2);
    });

    test("removes the node at the tail correctly", () => {
      list.removeAt(2);
      expect(list.toString()).toBe("( dog ) -> ( cat ) -> null");
      expect(list.tail()).toBe("cat");
      expect(list.size()).toBe(2);
    });
  });
});
