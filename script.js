function careFor(name) {
  const actions = [
    `*gently pets ${name}*`,
    `*wraps ${name} in a warm blanket*`,
    `*gives ${name} a soft hug*`,
    `*boops ${name}'s nose*`,
    `*gives ${name} a cookie*`,
    `*brushes ${name}'s hair softly*`,
    `*pats ${name}'s head*`,
    `*sits beside ${name} for a while*`,
    `*fixes ${name}'s hair carefully*`,
    `*hands ${name} a warm drink*`,
    `*holds ${name}'s hands gently*`,
    `*gives ${name} a little forehead kiss*`,
    `*lets ${name} rest somewhere comfy*`,
    `*offers ${name} a sweet treat*`
  ];

  const compliments = [
    "you're so cute",
    "you're absolutely adorable",
    "you're doing really well",
    "you're precious",
    "you're loved",
    "you're the sweetest ever",
    "you make the world brighter",
    "you're amazing just the way you are",
    "you're super huggable",
    "you're a bundle of joy",
    "you're incredibly special",
    "you're shining today",
    "you're soft and wonderful",
    "you're the cutest being alive",
    "you deserve all the good things",
    "you're lovely",
    "you're delightful",
    "you're wonderful to be around",
    "you're charming",
    "you're truly darling"
  ];

  const output = document.getElementById("output");
  output.textContent = "";

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  const shuffledActions = [...actions];
  const shuffledCompliments = [...compliments];

  shuffle(shuffledActions);
  shuffle(shuffledCompliments);

  let actionIndex = 0;
  let complimentIndex = 0;

  function doCare() {
    if (actionIndex >= shuffledActions.length) {
      shuffle(shuffledActions);
      actionIndex = 0;
    }

    if (complimentIndex >= shuffledCompliments.length) {
      shuffle(shuffledCompliments);
      complimentIndex = 0;
    }

    const action = shuffledActions[actionIndex++];
    const compliment = shuffledCompliments[complimentIndex++];

    output.textContent += action + "\n";
    output.textContent += `${name}, ${compliment}.\n\n`;
  }

  for (let i = 0; i < 3; i++) {
    setTimeout(doCare, i * 1000);
  }
}

document.getElementById("careBtn").addEventListener("click", function () {
  const name = document.getElementById("nameInput").value.trim() || "friend";
  careFor(name);
});