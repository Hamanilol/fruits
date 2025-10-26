const mongoose = require("mongoose")

const fruitSchema = new mongoose.Schema({
  name: String,
  isReadyToEat: Boolean,
  color: String,
})

const Fruit = mongoose.model("Fruit", fruitSchema)

module.exports = Fruit
