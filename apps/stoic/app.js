// Public domain translations by George Long and Elizabeth Carter.
const entries = [
  [
    "Some things are in our control and others not.",
    "Epictetus",
    "Enchiridion"
  ],
  [
    "Do not act as if thou wert going to live ten thousand years.",
    "Marcus Aurelius",
    "Meditations IV"
  ],
  [
    "If it is not right, do not do it: if it is not true, do not say it.",
    "Marcus Aurelius",
    "Meditations XII"
  ],
  [
    "The best way of avenging thyself is not to become like the wrong doer.",
    "Marcus Aurelius",
    "Meditations VI"
  ],
  [
    "All things are change, yet we need not fear anything new.",
    "Marcus Aurelius",
    "Meditations VIII"
  ],
  [
    "If a man is mistaken, instruct him kindly and show him his error.",
    "Marcus Aurelius",
    "Meditations X"
  ],
  [
    "When you are going about any action, remind yourself what nature the action is.",
    "Epictetus",
    "Enchiridion"
  ],
  [
    "While thou livest, while it is in thy power, be good.",
    "Marcus Aurelius",
    "Meditations IV"
  ],
  [
    "Practise thyself even in the things which thou despairest of accomplishing.",
    "Marcus Aurelius",
    "Meditations XII"
  ],
  [
    "Neither worse then nor better is a thing made by being praised.",
    "Marcus Aurelius",
    "Meditations IV"
  ],
  [
    "Consider that everything is opinion, and opinion is in thy power.",
    "Marcus Aurelius",
    "Meditations XII"
  ],
  [
    "The universe is transformation: life is opinion.",
    "Marcus Aurelius",
    "Meditations IV"
  ]
]
const landscapes = ["temple", "lake", "moon"]
const get = (selector) => document.querySelector(selector)
function previous(key) {
  try {
    return Number(localStorage.getItem(key) ?? -1)
  } catch {
    return -1
  }
}
function remember(key, value) {
  try {
    localStorage.setItem(key, String(value))
  } catch {
    // In private frames, keep rotating within this visit.
  }
}
function different(count, last) {
  if (!(last >= 0 && last < count)) return Math.floor(Math.random() * count)
  return (last + 1 + Math.floor(Math.random() * (count - 1))) % count
}
const lastScene = previous("scene")
let landscape =
  lastScene >= 0 && lastScene < landscapes.length
    ? lastScene
    : Math.floor(Math.random() * landscapes.length)
const images = landscapes.map((name) => {
  const img = new Image()
  img.src = name + ".webp"
  get("#landscape").append(img)
  return img
})
function scene(index) {
  landscape = index
  remember("scene", index)
  images.forEach((img, i) => {
    img.classList.toggle("active", index === i)
  })
}
let index = different(entries.length, previous("reading"))
function render() {
  remember("reading", index)
  scene((landscape + 1) % images.length)
  const [quote, author, book] = entries[index]
  get("h1").textContent = quote
  const work = document.createElement("i")
  work.textContent = book
  get("#source").replaceChildren(author + "  ·  ", work)
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
    get("article").animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 480, easing: "ease-out" }
    )
}
get("#next").onclick = () => {
  index = (index + 1) % entries.length
  render()
}
render()
