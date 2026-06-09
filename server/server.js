import express from 'express';
import { configDotenv } from 'dotenv';
// app.use(express.json()) is middleware that automatically converts incoming JSON data from requests into a JavaScript
//  object so you can easily access it via req.body.
import cors from 'cors';
const app = express();
app.use(express.json());
app.use(cors());
const port = process.env.PORT || 5000;
app.get('/',(req,res)=>{
    res.send('server is running');
})
app.listen(port,() => {
    console.log("server");
});
