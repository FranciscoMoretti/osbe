// Public domain translations by George Long and Elizabeth Carter.
const classics = [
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

// Original writing, separate from the public-domain translations.
const pauses = [
  "You can rest while there are still things to do.",
  "Let your eyes settle on the farthest thing you can see.",
  "You can miss someone and send the first hello.",
  "One small promise kept to yourself counts.",
  "A thought can pass through without becoming a plan.",

  "Feel the weight of your feet on the floor.",
  "Give yourself the patience you give a friend looking for words.",
  "There’s time to taste the first sip.",
  "You get to change your mind after a good night’s sleep.",
  "Some days, getting started means clearing a little space.",

  "Leave a little room in the day for something unplanned.",
  "Your shoulders can come down now.",
  "A quiet thank-you can travel a long way.",
  "Let the first draft be a little clumsy.",
  "There’s a sound in the room you may have stopped hearing.",

  "A difficult morning can still have a gentle afternoon.",
  "Give the person in front of you the whole sentence.",
  "Take a moment to notice where the light falls.",
  "You can care deeply and still say no.",
  "One page is a perfectly good visit to a book.",

  "Let your hands open for a moment.",
  "You can begin again halfway through a Tuesday.",
  "Think of someone whose laugh you’d know anywhere.",
  "A few minutes outside belong on the calendar too.",
  "Something you do easily today once took all your courage.",

  "You’re allowed to enjoy the part you’ve already finished.",
  "Notice one shade of green you’d find hard to name.",
  "A short walk can be its own destination.",
  "You can ask for company before you know what to say.",
  "Let this breath finish at its own pace.",

  "You can take a break before you run out of steam.",
  "Someone taught you a small kindness you still carry.",
  "Put both feet down. Let the chair hold you.",
  "Put on a song you used to know by heart.",
  "A slower answer can be a kinder one.",

  "Give one ordinary thing your full attention.",
  "Even a small boundary makes room for something you love.",
  "A warm cup is a good reason to use both hands.",
  "A bad five minutes can stay five minutes.",
  "You’re allowed to be a beginner in public.",

  "Let your jaw soften. Leave a little space between your teeth.",
  "You can be proud of something nobody else saw.",
  "Remember a place where you felt welcome.",
  "A few minutes of play need no explanation.",
  "The next small choice is still yours.",

  "Leave one silence unfilled.",
  "You can take the scenic way home.",
  "A friend might love to hear what reminded you of them.",
  "Notice the steady things holding you up today.",
  "You can set a worry down and come back to it later.",

  "Feel the air on the backs of your hands.",
  "One honest sentence is enough to start a conversation.",
  "You have time to notice something beautiful on the way.",
  "A mistake can be small enough to mend.",
  "You deserve a little of the care you give away.",

  "Let the next minute belong to just one thing.",
  "Think of a meal you’d love to share again.",
  "You can pause between a feeling and a reply.",
  "Look up long enough to see a cloud change shape.",
  "Let today end with a few things unfinished."
]
const readings = pauses.map((text) => [text, "Stoic", "A quiet moment"])
classics.forEach((entry, i) => readings.splice(i * 6 + 5, 0, entry))

// Each scene has its own palette even if the image request fails.
const scenes = [
  ["surf", "#209bb3", "#eac59b"],
  ["dunes", "#fc9b71", "#942d29"],
  ["woods", "#babb78", "#145243"],
  ["blossom", "#f7c6cc", "#78629c"],
  ["moon", "#374888", "#0e1933"],
  ["meadow", "#7ab8cc", "#e9b52b"],
  ["aurora", "#07374d", "#3dc595"],
  ["temple", "#e69e49", "#734231"],
  ["lake", "#adc1b2", "#184546"]
]
function start(key, length) {
  try {
    const last = Number(localStorage.getItem(key) ?? -1)
    if (Number.isInteger(last) && last >= 0 && last < length)
      return (last + 1) % length
  } catch {
    /* Private frames can disable storage. */
  }
  return Math.floor(Math.random() * length)
}
function prepare(index) {
  const image = new Image()
  image.alt = ""
  image.src = scenes[index][0] + ".webp"
  return image
}
const landscape = document.querySelector("#landscape")
const next = document.querySelector("#next")
let reading = start("wellbeing-reading", readings.length)
let scene = start("wellbeing-scene", scenes.length)
let upcoming = prepare(scene)
async function advance() {
  if (next.disabled) return
  next.disabled = true
  const image = upcoming
  const [, sky, ground] = scenes[scene]
  const [text, author, book] = readings[reading]
  // Bound slow loads. Never keep the previous picture behind new text.
  let timer
  try {
    await Promise.race([
      image.decode(),
      new Promise((resolve) => {
        timer = setTimeout(resolve, 1200)
      })
    ])
  } catch {
    /* The scene's gradient stands in for missing artwork. */
  } finally {
    clearTimeout(timer)
  }
  landscape.style.background =
    "linear-gradient(145deg," + sky + "," + ground + ")"
  landscape.replaceChildren(image)
  document.querySelector("h1").textContent = text
  const work = document.createElement("i")
  work.textContent = book
  document.querySelector("#source").replaceChildren(author + "  ·  ", work)
  try {
    localStorage.setItem("wellbeing-reading", String(reading))
    localStorage.setItem("wellbeing-scene", String(scene))
  } catch {
    /* Continue rotating in memory. */
  }
  reading = (reading + 1) % readings.length
  scene = (scene + 1) % scenes.length
  upcoming = prepare(scene)
  next.disabled = false
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
    document.querySelector("article").animate(
      [
        { opacity: 0.45, transform: "translateY(5px)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 320, easing: "ease-out" }
    )
}
next.onclick = advance
advance()
