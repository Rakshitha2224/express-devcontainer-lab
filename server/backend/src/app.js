import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to the Math & Quotes API! Use /math or /quotebook endpoints.");
});

app.get("/math/circle/:r", (req, res) => {
  const r = Number(req.params.r);
  const area = Math.PI * r * r;
  const circumference = 2 * Math.PI * r;
  res.json({ radius: r, area, circumference });
});

app.get("/math/rectangle/:w/:h", (req, res) => {
  const w = Number(req.params.w);
  const h = Number(req.params.h);
  const area = w * h;
  const perimeter = 2 * (w + h);
  res.json({ width: w, height: h, area, perimeter });
});

app.get("/math/power/:base/:exponent", (req, res) => {
  const base = Number(req.params.base);
  const exponent = Number(req.params.exponent);
  let result = Math.pow(base, exponent);

  if (req.query.root) {
    const root = Number(req.query.root);
    result = Math.pow(result, 1 / root);
  }

  res.json({ result });
});


let categories = ['successQuotes', 'perseveranceQuotes', 'happinessQuotes'];

let successQuotes = [
  { quote: 'Success is not final, failure is not fatal: It is the courage to continue that counts.', author: 'Winston S. Churchill' },
  { quote: 'The way to get started is to quit talking and begin doing.', author: 'Walt Disney' }
];

let perseveranceQuotes = [
  { quote: 'It’s not that I’m so smart, it’s just that I stay with problems longer.', author: 'Albert Einstein' },
  { quote: 'Perseverance is failing 19 times and succeeding the 20th.', author: 'Julie Andrews' }
];

let happinessQuotes = [
  { quote: 'Happiness is not something ready made. It comes from your own actions.', author: 'Dalai Lama' },
  { quote: 'For every minute you are angry you lose sixty seconds of happiness.', author: 'Ralph Waldo Emerson' }
];

app.get("/quotebook/categories", (req, res) => {
  const response = categories.map(cat => `A possible category is ${cat}`).join("\n");
  res.type("text").send(response);
});

app.get("/quotebook/quote/:category", (req, res) => {
  const category = req.params.category;

  if (!categories.includes(category)) {
    return res.status(400).json({ error: `no category listed for ${category}` });
  }

  let selectedArray;
  if (category === "successQuotes") selectedArray = successQuotes;
  else if (category === "perseveranceQuotes") selectedArray = perseveranceQuotes;
  else if (category === "happinessQuotes") selectedArray = happinessQuotes;

  const randomQuote = selectedArray[Math.floor(Math.random() * selectedArray.length)];
  res.json(randomQuote);
});

app.post("/quotebook/quote/new", (req, res) => {
  const { category, quote, author } = req.body;

  if (!category || !quote || !author || !categories.includes(category)) {
    return res.status(400).json({ error: "invalid or insufficient user input" });
  }

  const newQuote = { quote, author };
  if (category === "successQuotes") successQuotes.push(newQuote);
  else if (category === "perseveranceQuotes") perseveranceQuotes.push(newQuote);
  else if (category === "happinessQuotes") happinessQuotes.push(newQuote);

  res.send("Success!");
});


app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
