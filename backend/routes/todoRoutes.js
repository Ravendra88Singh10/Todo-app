const router = require("express").Router();
const Todo = require("../models/todo");

router.get("/", async (req,res)=>{
  const todos = await Todo.find();
  res.json(todos);
});

router.post("/", async (req,res)=>{
  const newTodo = new Todo({text:req.body.text, completed:false});
  await newTodo.save();
  res.json(newTodo);
});

router.delete("/:id", async (req,res)=>{
  await Todo.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

router.put("/:id", async (req,res)=>{
  const todo = await Todo.findById(req.params.id);
  todo.completed = !todo.completed;
  await todo.save();
  res.json(todo);
});

module.exports = router;
