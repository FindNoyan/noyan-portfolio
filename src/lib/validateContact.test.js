// Tests for the pure contact-form validator. Run with `npm test`
// (Node's built-in test runner — no extra dependencies).
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateContactForm, MIN_MESSAGE_LENGTH } from "./validateContact.js";

const errors = {
  name: "Please enter your name.",
  emailRequired: "Please enter your email.",
  emailInvalid: "Please enter a valid email address.",
  messageRequired: "Please write a short message.",
  messageTooShort: "Please write a little more — at least 10 characters.",
};

const valid = {
  name: "Test Visitor",
  email: "visitor@example.com",
  message: "I need a chatbot for my shop.",
};

test("valid values produce no problems", () => {
  assert.deepEqual(validateContactForm(valid, errors), {});
});

test("blank fields report every required error", () => {
  const problems = validateContactForm(
    { name: "  ", email: "", message: "   " },
    errors
  );
  assert.deepEqual(problems, {
    name: errors.name,
    email: errors.emailRequired,
    message: errors.messageRequired,
  });
});

test("malformed email reports the invalid error, not required", () => {
  const problems = validateContactForm(
    { ...valid, email: "not-an-email" },
    errors
  );
  assert.deepEqual(problems, { email: errors.emailInvalid });
});

test("message shorter than the minimum reports too-short", () => {
  const problems = validateContactForm(
    { ...valid, message: "x".repeat(MIN_MESSAGE_LENGTH - 1) },
    errors
  );
  assert.deepEqual(problems, { message: errors.messageTooShort });
});

test("surrounding whitespace is trimmed before checks", () => {
  const problems = validateContactForm(
    {
      name: "  Test Visitor  ",
      email: "  visitor@example.com  ",
      message: `  ${"x".repeat(MIN_MESSAGE_LENGTH)}  `,
    },
    errors
  );
  assert.deepEqual(problems, {});
});
