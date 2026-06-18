const quotes = [

{
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
},

{
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
},

{
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan"
},

{
    text: "Your limitation—it's only your imagination.",
    author: "R.K Narayan"
},

{
    text: "Push yourself, because no one else is going to do it for you.",
    author: "George Orwell"
},

{
    text: "Great things never come from comfort zones.",
    author: "Jane Austen"
},

{
    text: "Don't stop when you're tired. Stop when you're done.",
    author: "J.K Rowling"
}

];

const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");

const newQuoteBtn = document.getElementById("newQuoteBtn");
const likeBtn = document.getElementById("likeBtn");
const themeBtn = document.getElementById("themeBtn");

const likesDisplay = document.getElementById("likes");
const viewsDisplay = document.getElementById("views");

let likes = 0;
let views = 1;

newQuoteBtn.addEventListener("click", () => {

    const randomIndex = Math.floor(
        Math.random() * quotes.length
    );

    quoteText.textContent =
        `"${quotes[randomIndex].text}"`;

    authorText.textContent =
        `- ${quotes[randomIndex].author}`;

    views++;

    viewsDisplay.textContent = views;

});

likeBtn.addEventListener("click", () => {

    likes++;

    likesDisplay.textContent = likes;

});

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

});