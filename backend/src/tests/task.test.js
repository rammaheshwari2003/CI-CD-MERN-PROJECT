const test = require("node:test");
const assert = require("node:assert");
const validateTask = require("../utils/taskValidation");

test("Task title should be valid", () => {
  assert.strictEqual(validateTask("Learn CI/CD"), true);
});

test("Task title should not be empty", () => {
  assert.strictEqual(validateTask(""), false);
});

test("Task title should not be undefined", () => {
  assert.strictEqual(validateTask(undefined), false);
});
