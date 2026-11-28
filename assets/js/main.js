let idQuo = document.querySelector(".id-quo");
let quoTxt = document.querySelector(".quo-txt");
let autoQuoteBtn = document.querySelector("#auto-quote-btn");
let stopQuoteBtn = document.querySelector("#stop-quote-btn");
let newQuoteBtn = document.querySelector("#new-quote-btn");
let intervalId;
newQuoteBtn.addEventListener("click", displayQuote);
autoQuoteBtn.addEventListener("click", autoQuote);
stopQuoteBtn.addEventListener("click", stopquot);

async function getQuote() {
  let response = await fetch("quotes.json");
  let data = await response.json();

  return data;
}
async function displayQuote() {
  let data = await getQuote();
  let randomIndex = Math.floor(Math.random() * data.length);
  let quote = data[randomIndex];
  idQuo.innerHTML = quote.id;
  quoTxt.innerHTML = quote.text;
}
async function autoQuote() {
  intervalId = setInterval(displayQuote, 3000);
}
async function stopquot() {
  clearInterval(intervalId);
}
