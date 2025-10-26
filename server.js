const dotenv = require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const app = express()

mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on("connected", () => {
  console.log("Connected to MongoDB")
})

const Fruit = require("./models/Fruit.js")

app.use(express.urlencoded({ extended: false }))

app.get("/", async (req, res) => {
  res.render("index.ejs")
})
app.get("/fruits/new", async (req, res) => {
  res.render("fruits/new.ejs")
})
app.post("/fruits", async (req, res) => {
  if (req.body.isReadyToEat === "on") {
    req.body.isReadyToEat = true
  } else {
    req.body.isReadyToEat = false
  }
  await Fruit.create(req.body)
  res.redirect("/fruits/new")
})
app.listen(3000, () => {
  console.log("listening on port 3000")
})
