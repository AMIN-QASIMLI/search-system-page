const express = require("express");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));
const cheerio = require("cheerio");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/scrape", async (req, res) => {
  const url = req.query.url;

  try {
    const html = await fetch(url).then((r) => r.text());
    const $ = cheerio.load(html);

    const products = [];

    $(".products-i").each(function () {
      const item = $(this);

      const title = item.find(".products-name").text().trim() || "";
      const link = "https://tap.az" + (item.find("a").attr("href") || "");
      const price = item.find(".price-val").text().trim() || "";
      const currency = item.find(".price-cur").text().trim() || "";
      const location = item.find(".products-created").text().trim() || "";
      const image =
        item.find("img").attr("data-img-src") ||
        item.find("img").attr("src") ||
        "";

      products.push({
        title,
        link,
        price,
        currency,
        location,
        image,
      });
    });

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Scrape failed", details: err.message });
  }
});

app.listen(3001, () => console.log("Server started at Local Host 3001! 👍"));
