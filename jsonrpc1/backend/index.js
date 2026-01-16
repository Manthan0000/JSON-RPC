const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const User = require('./models/User');
const methodOverride = require('method-override');

const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use(methodOverride('_method'));
app.use(bodyParser.urlencoded({ extended: true }));
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

mongoose.connect('mongodb://localhost:27017/manthan', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('Connected to MongoDB');
})
.catch((error) => {
  console.error('MongoDB connection error:', error);
});

app.post("/jsonrpc", async (req, res) => {
  const {jsonrpc , method , params ,id } = req.body;

  if (method === "addUser"){
    const { username, email, password } = params;
    const user = new User({ username, email, password });
    await user.save();
    res.json({ jsonrpc:"2.0", result: user ,id });
  }else if(method === "getUsers"){
    const users = await User.find({});
    res.json({ jsonrpc:"2.0", result: users ,id });
  } else if(method === "deleteUser"){
    const { username } = params;
    await User.findOneAndDelete({ username });
    res.json({ jsonrpc:"2.0", result: "User deleted", id });
  }else if(method === "updateUser"){
    const { username, email, password } = params;
    const user = await User.findOneAndUpdate({ username }, { email, password }, { new: true });
    if (user) { 
      res.json({ jsonrpc:"2.0", result: user, id });
    } else {
      res.json({ jsonrpc:"2.0", error: "User not found", id });
    }
  }else {
    res.json({ jsonrpc:"2.0", error: "method not found", id });
  }
});