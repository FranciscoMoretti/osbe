import icon from "data-base64:../../assets/icon.png"
import postcard from "data-base64:../study-break/westminster.webp"
import licence from "data-text:../study-break/LICENSE.txt"

import "../study-break/study-break.css"

import { answerChoices, QUESTION_COUNT, studyRound } from "../lib/study-break"

function element<T extends HTMLElement = HTMLElement>(id: string) {
  return document.getElementById(id) as T
}

const round = element("round")
const complete = element("complete")
const title = element("question")
const instructions = element("instructions")
const step = element("step")
const progress = element<HTMLProgressElement>("progress")
const answers = element("answers")
const feedback = element("feedback")
const check = element<HTMLButtonElement>("check")
const next = element<HTMLButtonElement>("next")
const dashboardStatus = element("dashboard-status")
const revision = new URLSearchParams(location.search).get("revision")
let questions = studyRound()
let choices: ReturnType<typeof answerChoices> = []
let selected = new Set<number>()
let index = 0
let correctCount = 0

function notifyBlocker(type: string) {
  window.parent.postMessage({ type, revision }, "*")
}

function renderQuestion() {
  const question = questions[index]
  const required = question.answer.length
  choices = answerChoices(question)
  selected = new Set()
  title.textContent = question.question
  step.textContent = `Question ${index + 1} of ${questions.length}`
  progress.value = index + 1
  instructions.textContent = `Choose ${required} answers`
  instructions.hidden = required === 1
  check.hidden = required === 1
  check.disabled = true
  feedback.hidden = true
  next.hidden = true

  answers.replaceChildren(
    ...choices.map(({ label }, number) => {
      const button = document.createElement("button")
      const mark = document.createElement("span")
      mark.className = "choice-mark"
      mark.setAttribute("aria-hidden", "true")
      mark.textContent = "ABCD"[number]
      button.type = "button"
      button.className = "choice"
      button.append(mark, label)

      if (required > 1) button.setAttribute("aria-pressed", "false")
      button.addEventListener("click", () => {
        if (selected.has(number)) {
          selected.delete(number)
        } else if (selected.size < required) {
          selected.add(number)
        }
        if (required === 1) {
          checkAnswer()
        } else {
          button.setAttribute("aria-pressed", String(selected.has(number)))
          check.disabled = selected.size !== required
        }
      })
      return button
    })
  )
}

function checkAnswer() {
  const question = questions[index]
  if (!feedback.hidden || selected.size !== question.answer.length) return
  const correct = [...selected].every((number) => choices[number].correct)
  correctCount += Number(correct)
  choices.forEach((choice, number) => {
    const button = answers.children[number] as HTMLButtonElement
    button.disabled = true
    if (choice.correct || selected.has(number)) {
      button.dataset.answer = choice.correct ? "correct" : "incorrect"
      button.firstElementChild!.textContent = choice.correct ? "✓" : "×"
    }
  })
  feedback.dataset.answer = correct ? "correct" : "incorrect"
  element("verdict").textContent = correct ? "Correct" : "Incorrect"
  element("explanation").textContent = question.explanation
  check.hidden = true
  feedback.hidden = false
  next.firstChild!.textContent =
    index === questions.length - 1 ? "See results " : "Next question "
  next.hidden = false
  next.focus()
}

check.addEventListener("click", checkAnswer)
next.addEventListener("click", () => {
  index += 1
  if (index === questions.length) {
    const score = element("score")
    score.setAttribute(
      "aria-label",
      `${correctCount} out of ${questions.length} correct`
    )
    element("score-value").textContent = String(correctCount)
    element("score-total").textContent = String(questions.length)
    round.hidden = true
    complete.hidden = false
    notifyBlocker("activity-complete")
    score.focus()
    return
  }
  renderQuestion()
  title.focus()
})

element("restart").addEventListener("click", () => {
  questions = studyRound(questions)
  index = 0
  correctCount = 0
  round.hidden = false
  complete.hidden = true
  dashboardStatus.hidden = true
  notifyBlocker("activity-restart")
  renderQuestion()
  title.focus()
})

element("dashboard").addEventListener("click", () => {
  notifyBlocker("open-dashboard")
})

window.addEventListener("message", (event) => {
  if (event.source !== window.parent || event.origin !== location.origin) return
  if (event.data?.type !== "dashboard-unavailable") return
  dashboardStatus.textContent = "The dashboard couldn’t open. Try again."
  dashboardStatus.hidden = false
})

element<HTMLImageElement>("brand-icon").src = icon
element<HTMLImageElement>("westminster").src = postcard
element("question-license").textContent = licence
element("bank-size").textContent =
  `Five questions per round · ${QUESTION_COUNT} in the bank`
progress.max = questions.length
renderQuestion()
