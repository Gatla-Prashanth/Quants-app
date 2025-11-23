// Large collection of English quotes
const quotes = [
    { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
    { text: "Well done is better than well said.", author: "Benjamin Franklin" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "Happiness depends upon ourselves.", author: "Aristotle" },
    { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Act as if what you do makes a difference. It does.", author: "William James" },
    { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "Don’t wait. The time will never be just right.", author: "Napoleon Hill" },
    { text: "Your limitation—it's only your imagination.", author: "Unknown" },
    { text: "What we think, we become.", author: "Buddha" }
];

// Page elements
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");

// Function to display a random quote
function displayRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];

    quoteText.textContent = quote.text;
    quoteAuthor.textContent = "- " + quote.author;
}

// Show a quote when the page loads
window.onload = displayRandomQuote;

// New quote on button click
newQuoteBtn.addEventListener("click", displayRandomQuote);
