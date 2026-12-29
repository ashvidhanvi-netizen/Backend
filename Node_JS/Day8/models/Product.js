import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

    productName: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    category: {
        type: String,
        required: true
    },

    stock: {
        type: Number,
        required: true,
        min: 0
    },

    rating: {
        type: Number,
        required: true,
        min: 0,
        max: 5
    }

}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);

export default Product;