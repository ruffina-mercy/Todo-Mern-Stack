//Express
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//Create an instance of express
const app = express();
app.use(express.json());
app.use(cors());

//Sample in-memory storage for todo items
// let todos=[];

//Connecting mongodb
mongoose
  .connect("mongodb://localhost:27017/mern-app")
  .then(() => {
    console.log("DB Connected");
  })
  .catch((err) => {
    console.log(err, "err");
  });

// Creating Schema
const todoSchema = new mongoose.Schema({
  title: {
    required: true,
    type: String,
  },
  description: String,
});

// Create Model
const todoModel = mongoose.model(
  "Todo",
  todoSchema
); /* Todo the model name should be in singular */

//Create a new todo item (API)
app.post("/todos", async (req, res) => {
  const { title, description } = req.body;
  /* const newTodo={
    id:todos.length+1   ,
    title,
    description
};
todos.push(newTodo);
console.log(todos,"todos"); */
  try {
    const newTodo = new todoModel({ title, description });
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

//Get all items
app.get("/todos", async (req, res) => {
  try {
    const todos = await todoModel.find();
    res.json(todos);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// Update todo item
app.put("/todos/:id", async (req, res) => {
  try {
    const { title, description } = req.body;
    const id = req.params.id;
    const updatedTodo = await todoModel.findByIdAndUpdate(
      id,
      {
        title,
        description,
      },
      { new: true }
    );
    if (!updatedTodo) {
      return res.status(404).json({ message: "Data not found" });
    }
    res.json(updatedTodo);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.msg });
  }
});

// Delete todo item
app.delete("/todos/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await todoModel.findByIdAndDelete(id);
    res.status(204).end();
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

//Start the server
const port = 8000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
