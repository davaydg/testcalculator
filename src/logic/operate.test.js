import operate from "./operate";

describe("operate", () => {
  // Test 1
  it("adds two numbers", () => {
    expect(operate("2", "3", "+")).toBe("5");
  });

  // Test 2
  it("subtracts two numbers", () => {
    expect(operate("5", "3", "-")).toBe("2");
  });

  // Test 3
  it("multiplies two numbers", () => {
    expect(operate("4", "3", "x")).toBe("12");
  });

  // Test 4
  it("divides two numbers", () => {
    expect(operate("10", "2", "÷")).toBe("5");
  });

  // Test 5
  it("throws an error for an unknown operation", () => {
    expect(() => operate("1", "2", "^")).toThrow("Unknown operation");
  });
});