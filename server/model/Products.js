const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: String,
    price: Number,
    description: String,
    quantity: Number,
    manufacturer: String,
    date: Date
})
const ProductModel = mongoose.model('Product', ProductSchema);
module.exports = ProductModel;