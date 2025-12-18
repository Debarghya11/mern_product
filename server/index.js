const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const ProductModel = require('./model/Products');

const app = express()
app.use(cors())
app.use(express.json())

app.listen(3001, () => {
    console.log("Server started on port 3001")
});

mongoose.connect('mongodb://127.0.0.1:27017/cruddb')

app.post('/createProduct',  (req, res) => {
    ProductModel.create(req.body)
    .then(products => res.json(products))
    .catch(err => res.json(err));
});

app.get('/',  (req, res) => { 
    ProductModel.find({})
    .then(products => res.json(products))
    .catch(err => res.json(err));
});


app.get('/getProduct/:id',  (req, res) => {
    const id = req.params.id;
    ProductModel.findById({_id:id})
    .then(product => res.json(product))
    .catch(err => res.json(err));
});


app.put('/updateProduct/:id',  (req, res) => {
    const id = req.params.id;
    ProductModel.findByIdAndUpdate({_id:id}, {
        name:req.body.name, 
        price:req.body.price, 
        description:req.body.description, 
        quantity:req.body.quantity, 
        manufacturer:req.body.manufacturer, 
        date:req.body.date})
        
    .then(product => res.json(product))
    .catch(err => res.json(err));
});


app.delete('/deleteProduct/:id',  (req, res) => {
    const id = req.params.id;
    ProductModel.findByIdAndDelete({_id:id})
    .then(product => res.json(product))
    .catch(err => res.json(err));
});