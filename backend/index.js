const express = require('express')
const mongoose = require('mongoose');
const app = express()
const cors = require('cors')
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

async function main(){
    await mongoose.connect('mongodb+srv://1jt23cs136:rZwe4OacqaXicElY@forkcast.m5y3bya.mongodb.net/ForkCast?retryWrites=true&w=majority&appName=ForkCast');


app.get('/', (req, res) => {
  res.send('ForkCast App Server is running!')
})
}
main().then(()=>console.log("Mongodb Connected Successfully!")).catch(err => console.log(err));
//1jt23cs136
//rZwe4OacqaXicElY

//routes
const ItemRoutes = require("./src/routes/ItemRoutes");
const CategoryRoutes = require("./src/routes/categoryRoute")
app.use('/api',ItemRoutes);
app.use('/api',CategoryRoutes);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
