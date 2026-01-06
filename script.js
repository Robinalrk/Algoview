let currentAlgo = null
let steps = []
let currentStep = -1

// ---------- View Control ----------
function showHome() {
  document.getElementById("home").classList.remove("hidden")
  document.getElementById("algorithm").classList.add("hidden")
}

function loadAlgorithm(algo) {
  currentAlgo = algo
  document.getElementById("home").classList.add("hidden")
  document.getElementById("algorithm").classList.remove("hidden")

  if (algo === "bubble") loadBubbleMeta()
  if (algo === "insertion") loadInsertionMeta()

  reset()
}

// ---------- Metadata ----------
function loadBubbleMeta() {
  algoName.innerText = "Bubble Sort"
  algoDesc.innerText =
    "Bubble Sort compares adjacent elements and swaps them if needed."

  pseudo.innerText =
`for i = 0 to n-1
  for j = 0 to n-i-2
    if a[j] > a[j+1]
      swap(a[j], a[j+1])`

  staticExample.innerText =
`Input: [5, 1, 4, 2]
Compare → Swap
Result: [1, 2, 4, 5]`
}

function loadInsertionMeta() {
  algoName.innerText = "Insertion Sort"
  algoDesc.innerText =
    "Insertion Sort builds the sorted array one element at a time."

  pseudo.innerText =
`for i = 1 to n-1
  key = a[i]
  shift elements
  insert key`

  staticExample.innerText =
`Input: [5, 1, 4, 2]
Insert progressively
Result: [1, 2, 4, 5]`
}

// ---------- Start ----------
function start() {
  const input = inputArray.value
    .split(",")
    .map(n => Number(n.trim()))
    .filter(n => !isNaN(n))

  if (!input.length) return alert("Enter valid numbers")

  steps = []
  currentStep = -1

  if (currentAlgo === "bubble") bubbleSteps(input)
  if (currentAlgo === "insertion") insertionSteps(input)

  nextStep()
}

// ---------- Steps ----------
function bubbleSteps(arr) {
  let a = [...arr]
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      steps.push({
        arr: [...a],
        hl: [j, j + 1],
        text: `Compare ${a[j]} and ${a[j + 1]}`
      })
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]]
        steps.push({
          arr: [...a],
          hl: [j, j + 1],
          text: "Swap because order is incorrect"
        })
      }
    }
  }
}

function insertionSteps(arr) {
  let a = [...arr]
  for (let i = 1; i < a.length; i++) {
    let key = a[i]
    let j = i - 1
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j]
      steps.push({
        arr: [...a],
        hl: [j, j + 1],
        text: `Shift ${a[j]} right`
      })
      j--
    }
    a[j + 1] = key
    steps.push({
      arr: [...a],
      hl: [j + 1],
      text: `Insert ${key}`
    })
  }
}

// ---------- Controls ----------
function nextStep() {
  if (currentStep < steps.length - 1) {
    currentStep++
    render()
  }
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--
    render()
  }
}

function reset() {
  steps = []
  currentStep = -1
  array.innerHTML = ""
  stepText.innerText = "Click Start to begin."
}

// ---------- Render ----------
function render() {
  const step = steps[currentStep]
  if (!step) return

  array.innerHTML = ""
  step.arr.forEach((v, i) => {
    const d = document.createElement("div")
    d.className = "cell"
    d.innerText = v
    if (step.hl.includes(i)) d.classList.add("active")
    array.appendChild(d)
  })

  stepText.innerText = step.text
}

// ---------- Initial Load ----------
showHome()
