var quotes = document.getElementById("myQuotes");

var quoteList = [
  {
    quote: "“Be yourself; everyone else is already taken.”",
    author: "Oscar Wilde",
  },
  {
    quote: "“The best way to get started is to quit talking and begin doing.”",
    author: "Walt Disney",
  },
  {
    quote: "“So many books, so little time.”",
    author: "Frank Zappa",
  },
  {
    quote:
      "“You know you're in love when you can't fall asleep because reality is finally better than your dreams.”",
    author: "Dr. Seuss",
  },
  {
    quote: "“Be the change that you wish to see in the world.”",
    author: "Mahatma Gandhi",
  },
  {
    quote:
      "“I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.”",
    author: "Maya Angelou",
  },
];
function newQuote() {
  var randomNumber = Math.floor(Math.random() * quoteList.length);
  quotes.innerHTML = `          
  <p class="fs-3 my-4">${quoteList[randomNumber].quote}</p>
            <p class="fs-3">${quoteList[randomNumber].author}</p>`;
  console.log(randomNumber);
}
