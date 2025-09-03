const actions = [
    "quit your job",
    "invest in beanie babies",
    "use mayonnaise as sunscreen",
    "practice sword fighting in the grocery aisle",
    "replace all your lightbulbs with candles"
];

const consequences = [
    "so you don't die",
    "for when you're sad",
    "because you suck",
    "so you don't crash and burn",
    "because what could possibly go wrong"
];

const bonuses = [
    "Trust me, I read it on the internet.",
    "It'll probably be fine.",
    "It worked for my cousin's friend's dad's wife once.",
    "doctors hate this one simple trick.",
    "If it fails, just blame the dog."
];

// Function to pick a random item from an array
function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Build the message
function generateMessage() {
    const part1 = randomChoice(actions);
    const part2 = randomChoice(consequences);
    const part3 = randomChoice(bonuses);

    return `Terrible advice : You should ${part1} ${part2}. ${part3}`
}

document.getElementById("generate").addEventListener("click", () => {
    document.getElementById("output").textContent = generateMessage();
});

// Print the message when the program runs
console.log(generateMessage());
