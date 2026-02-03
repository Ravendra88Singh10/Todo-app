const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/todoapp")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.use("/todos", require("./routes/todoRoutes"));

app.get("/", (req,res)=>{
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log(`Server running on ${PORT}`));
