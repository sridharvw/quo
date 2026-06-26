const quotes = [
  "Your future is created by what you do today.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it.",
  "Success doesn't just find you. You have to go out and get it.",
  "The harder you work, the luckier you get.",
  "Don't stop when you're tired. Stop when you're done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for.",
  "Little things make big days.",
  "Small steps taken daily become big results over time.",
  "Discipline will take you places motivation cannot.",
"The best investment is the one you make in yourself.",
"Don't watch the clock; do what it does. Keep going.",
"Success is the sum of small efforts repeated every day.",
"Your future is created by what you do today, not tomorrow.",
"Dream big, start small, act now.",
"Consistency beats intensity when intensity doesn't last.",
"The pain of regret lasts longer than the pain of effort.",
"Money grows where patience stays."
];
const colors = ["#000000","#d4cdcd", "#e76f51", "#457b9d", "#c02ca9", "#46b5e1"];

let count = 0;

function generateQuote() {
  // random quote
  let randomNumber = Math.floor(Math.random() * quotes.length);
  let randomQuote = quotes[randomNumber];
  document.getElementById("quote-box").textContent = randomQuote;

  // random background color
  let randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = randomColor;

  // counter
  count++;
  document.getElementById("counter").textContent = "Quotes generated: " + count;
}

function copyQuote() {
  let quote = document.getElementById("quote-box").textContent;
  navigator.clipboard.writeText(quote);
  alert("Quote copied!");
}
