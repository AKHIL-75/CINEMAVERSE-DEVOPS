const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/movies", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "movies.html"));
});

app.get("/series", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "series.html"));
});

app.get("/watchlist", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "watchlist.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "about.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "contact.html"));
});

app.get("/gallery", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "gallery.html"));
});

app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin.html"));
});

app.get("/index.html", (req, res) => {
  res.redirect("/");
});

app.get("/movies.html", (req, res) => {
  res.redirect("/movies");
});

app.get("/series.html", (req, res) => {
  res.redirect("/series");
});

app.get("/watchlist.html", (req, res) => {
  res.redirect("/watchlist");
});

app.get("/login.html", (req, res) => {
  res.redirect("/login");
});

app.get("/about.html", (req, res) => {
  res.redirect("/about");
});

app.get("/contact.html", (req, res) => {
  res.redirect("/contact");
});

app.get("/gallery.html", (req, res) => {
  res.redirect("/gallery");
});

app.get("/admin.html", (req, res) => {
  res.redirect("/admin");
});

app.use(express.static("public"));

app.get("/api/test", (req, res) => {
  res.json({ message: "Server working perfectly" });
});

app.listen(3000, () => console.log("Server running on port 3000"));