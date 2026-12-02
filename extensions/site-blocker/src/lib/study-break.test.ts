import assert from "node:assert/strict"
import test from "node:test"

import bank from "../study-break/questions.json"
import {
  answerChoices,
  QUESTION_COUNT,
  ROUND_SIZE,
  studyRound
} from "./study-break"

test("the complete study bank has unique questions and viable answer choices", () => {
  assert.equal(QUESTION_COUNT, 391)
  assert.equal(new Set(bank.map(({ id }) => id)).size, QUESTION_COUNT)
  for (const question of bank) {
    assert.equal(
      new Set(question.options).size,
      question.options.length,
      question.id
    )
    assert.ok([1, 2].includes(question.answer.length), question.id)
    const choices = answerChoices(question)
    assert.deepEqual(
      choices
        .filter(({ correct }) => correct)
        .map(({ label }) => label)
        .sort(),
      question.answer.map((index) => question.options[index]).sort(),
      question.id
    )
  }
})

test("a round has five distinct questions and a retry excludes the previous round", () => {
  const first = studyRound()
  const second = studyRound(first)
  assert.equal(first.length, ROUND_SIZE)
  assert.equal(second.length, ROUND_SIZE)
  assert.equal(
    new Set([...first, ...second].map(({ id }) => id)).size,
    ROUND_SIZE * 2
  )
})
