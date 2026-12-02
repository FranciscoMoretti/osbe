import questionBank from "../study-break/questions.json"

export const ROUND_SIZE = 5
export const QUESTION_COUNT = questionBank.length
export type Question = (typeof questionBank)[number]

function shuffle<T>(values: T[]) {
  for (let index = values.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1))
    ;[values[index], values[target]] = [values[target], values[index]]
  }
  return values
}

export function studyRound(previousRound: readonly Question[] = []) {
  const excluded = new Set(previousRound.map((question) => question.id))
  return shuffle(
    questionBank.filter((question) => !excluded.has(question.id))
  ).slice(0, ROUND_SIZE)
}

export function answerChoices(question: Question) {
  const choices = question.options.map((label, index) => ({
    label,
    correct: question.answer.includes(index)
  }))
  return choices.length > 2 ? shuffle(choices) : choices
}
