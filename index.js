const express = require('express');
const {body, validationResult} = require('express-validator');
const userRoutes = require('./routes/user');

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/api", userRoutes);

const port = 3009;

app.get("/test", (req, res)=>{
    res.send("testing the server");
});














app.listen(port, () =>{
    console.log(`server is running at http://localhost:${port}`);
});