// Add the quotes array here
const quotes = [
  'When you eat, use your mouth - Adam',
  'When you sleep, close your eyes - Other Adam',
];

function setQuote() {
  const quote = document.getElementById("quote");
  const author = document.getElementById("author");

  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];

  const quoteParts = randomQuote.split(" - ");
  quote.innerHTML = quoteParts[0];
  author.innerHTML = `- ${quoteParts[1]}`;
}



