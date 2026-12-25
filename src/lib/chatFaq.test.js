// Tests for the local FAQ fallback. Run with `npm test` (Node's built-in
// test runner — no extra dependencies). These pin the answers to the real
// project state in src/data/content.js so stale copy (a shipped chatbot
// described as "not yet shipped", a live demo described as missing) fails
// here instead of reaching visitors.
import { test } from "node:test";
import assert from "node:assert/strict";
import { answerLocalFaq } from "./chatFaq.js";

test("AutoFlow answer says the chatbot is shipped and links the live demo", () => {
  const { matched, reply } = answerLocalFaq("Tell me about AutoFlow");
  assert.equal(matched, true);
  assert.match(reply, /https:\/\/autoflow\.findnoyan\.me/);
  assert.match(reply, /chatbot is shipped/);
  assert.doesNotMatch(reply, /not yet shipped/);
});

test("Cadence answer links the live demo, not 'no live demo'", () => {
  const { matched, reply } = answerLocalFaq("What is Cadence?");
  assert.equal(matched, true);
  assert.match(reply, /Live demo: https:\/\/cadence\.findnoyan\.me/);
  assert.doesNotMatch(reply, /no live demo/);
});

test("LeadFlow (the fourth project) has its own answer", () => {
  const { matched, reply } = answerLocalFaq("Tell me about LeadFlow");
  assert.equal(matched, true);
  assert.match(reply, /LeadFlow/);
  assert.match(reply, /https:\/\/leadflow\.findnoyan\.me/);
});

test("TaskLane still honestly says there is no live demo", () => {
  const { matched, reply } = answerLocalFaq("Tell me about TaskLane");
  assert.equal(matched, true);
  assert.match(reply, /no live demo for TaskLane/);
  assert.match(reply, /github\.com\/FindNoyan\/tasklane-app/);
});

test("greeting matches whole words only ('which' is not 'hi')", () => {
  assert.equal(answerLocalFaq("hi").matched, true);
  const { matched, reply } = answerLocalFaq("Which city is he based in?");
  assert.equal(matched, false);
  assert.doesNotMatch(reply, /^Hi!/);
});

test("unknown questions fall back unmatched with a contact hint", () => {
  const { matched, reply } = answerLocalFaq("What is the weather today?");
  assert.equal(matched, false);
  assert.match(reply, /calendly\.com|@/);
});
