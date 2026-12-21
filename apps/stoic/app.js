// Modern paraphrases. Each group moves between the three authors.
const marcus = (section, text) => [
  text,
  "Marcus Aurelius",
  "Meditations " + section
]
const epictetus = (chapter, text) => [
  text,
  "Epictetus",
  "Enchiridion " + chapter
]
const seneca = (letter, text) => [
  text,
  "Seneca",
  "Letter " + letter + " to Lucilius"
]

const readings = [
  epictetus(
    34,
    "When pleasure calls, let it wait. Picture how you’ll feel afterward."
  ),
  marcus("10.16", "You’ve spent enough time defining a good person. Be one."),
  seneca(1, "Time is the one loan even a grateful borrower can never repay."),

  epictetus(1, "Your choices are yours. What people make of them is theirs."),
  marcus(
    "4.49",
    "Be the headland. Let the waves spend themselves against you."
  ),
  seneca(7, "Keep company with people who help you grow. Return the favour."),

  epictetus(45, "You saw how much he drank. His motives are still unknown."),
  marcus(
    "2.5",
    "Give this act the care you would give the last act of your life."
  ),
  seneca(
    28,
    "You took yourself along. Why expect a new sky to cure an old worry?"
  ),

  epictetus(
    15,
    "At life’s table, take a modest share and let the dish pass on."
  ),
  marcus(
    "6.6",
    "The finest revenge is to keep their cruelty out of your character."
  ),
  seneca(2, "Stay with one good book long enough for it to change you."),

  epictetus(
    10,
    "Every difficulty asks which strength you’ll bring to meet it."
  ),
  marcus("3.4", "How much of your life goes into guessing what others think?"),
  seneca(
    47,
    "The person you order about breathes the same air and dies as you do."
  ),

  epictetus(8, "Practise wanting the day you have, exactly as it unfolds."),
  marcus("6.21", "Show me where I’m wrong and I’ll gladly change my mind."),
  seneca(13, "How much of today’s suffering belongs to an imagined tomorrow?"),

  epictetus(
    28,
    "Would you hand a stranger your body? Why give an insult your mind?"
  ),
  marcus("9.5", "You can do an injustice by standing aside."),
  seneca(
    5,
    "Eat from clay as gladly as from silver, and from silver as simply as clay."
  ),

  epictetus(
    4,
    "Expect splashes at the baths. Decide beforehand to keep your temper."
  ),
  marcus("8.32", "Build a life one action at a time. Give each one its due."),
  seneca(9, "Seek a friend for the chance to stand by someone in trouble."),

  epictetus(
    17,
    "The length of your part is up to the playwright. Play it well."
  ),
  marcus(
    "4.24",
    "Before you take on another task, ask whether it needs doing."
  ),
  seneca(11, "Choose someone you admire. Live as if they could see you."),

  epictetus(
    29,
    "Before you dream of the Olympic crown, consider the training."
  ),
  marcus("7.22", "Remember your own mistakes when someone else stumbles."),
  seneca(16, "Hunger knows when it has enough. Vanity never does."),

  epictetus(
    13,
    "Let people think you foolish about things you’ve chosen to let go."
  ),
  marcus(
    "5.1",
    "The birds are already at their work. What did you wake up to do?"
  ),
  seneca(3, "Take your time choosing a friend. Once you choose, trust them."),

  epictetus(
    43,
    "You can grasp a quarrel by the injury or by the bond you share."
  ),
  marcus("2.11", "You might leave life today. Let that shape your next words."),
  seneca(33, "You’ve learnt what the great thinkers said. What do you say?"),

  epictetus(
    6,
    "The beauty of your horse belongs to the horse. Take pride in how you act."
  ),
  marcus(
    "5.20",
    "When the way is blocked, the obstacle gives you something to practise."
  ),
  seneca(40, "Speak slowly enough to keep your own words under your command."),

  epictetus(19, "Choose contests where the victory lies in your own hands."),
  marcus(
    "4.3",
    "You can retreat into your own mind without travelling a mile."
  ),
  seneca(6, "What joy would there be in wisdom you had to keep to yourself?"),

  epictetus(
    23,
    "The moment you live for applause, the audience sets your course."
  ),
  marcus(
    "10.4",
    "When someone is mistaken, show them gently what they missed."
  ),
  seneca(18, "Try a few days with very little. Is this what you feared?"),

  epictetus(33, "Decide who you mean to be. Keep to it in company and alone."),
  marcus(
    "8.47",
    "An event arrives with your judgement attached. You can revise it."
  ),
  seneca(63, "In mourning a friend, remember the friends still within reach."),

  epictetus(
    35,
    "If the act is right, why hide it from someone who might disapprove?"
  ),
  marcus("6.54", "What harms the hive can hardly be good for the bee."),
  seneca(
    27,
    "You can hire someone to recite Homer. You can’t hire them to be wise for you."
  ),

  epictetus(
    37,
    "Take a part beyond your powers and you lose the one you could play well."
  ),
  marcus(
    "4.17",
    "Stop living as if you had ten thousand years. Do good today."
  ),
  seneca(
    23,
    "Choose a worthy course. A life spent drifting belongs to the current."
  ),

  epictetus(44, "A larger fortune makes you richer. What makes you better?"),
  marcus(
    "2.1",
    "Expect difficult people today. Like two hands, you were made to work together."
  ),
  seneca(
    15,
    "Name the point at which you’ll have enough, while you can still see it."
  ),

  epictetus(
    46,
    "At dinner, let your manners teach what you know of philosophy."
  ),
  marcus(
    "5.5",
    "Honesty, patience and generosity are open to you whatever your talents."
  ),
  seneca(26, "Facing mortality takes away one of fear’s strongest weapons."),

  epictetus(
    9,
    "An injured leg may stop your walk. It leaves your power to choose intact."
  ),
  marcus(
    "7.54",
    "Accept this moment, treat this person fairly, examine this thought."
  ),
  seneca(20, "Let wealth sit lightly in your hands, ready to leave."),

  epictetus(
    20,
    "Give yourself time after an insult. The first impulse loses its grip."
  ),
  marcus(
    "3.12",
    "Do the work in front of you with your whole strength and with kindness."
  ),
  seneca(
    48,
    "What burden does your clever argument lift from someone’s shoulders?"
  ),

  epictetus(
    26,
    "When your cup breaks, remember how calmly you took it when mine broke."
  ),
  marcus(
    "11.18",
    "Before anger takes charge, count the times you’ve needed forgiveness."
  ),
  seneca(32, "Live today so fully that tomorrow can come as a gift."),

  epictetus(
    5,
    "Between what happened and your distress lies what you believe it means."
  ),
  marcus("9.42", "Why expect a world full of people to be free of fools?"),
  seneca(
    24,
    "Take the mask off what frightens you. Look closely at what remains."
  )
]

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
  document
    .querySelector("#source")
    .replaceChildren("Adapted from " + author + "  ·  ", work)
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
