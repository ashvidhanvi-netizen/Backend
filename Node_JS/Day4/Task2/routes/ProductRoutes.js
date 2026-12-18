

import express from 'express'

const routes = express.Router()

let products = [
    { id: 1, name: "Samsung", category: "mobile", price: 20000 },
    { id: 2, name: "iPhone", category: "mobile", price: 60000 },
    { id: 3, name: "Laptop", category: "electronics", price: 45000 }
]


routes.get('/', (req, res) => {

    const category = req.query.category

    if (category) {
        const result = products.filter((p) => p.category === category)
        res.send(result)
    }
    else {
        res.send(products)
    }

})



routes.get('/:id', (req, res) => {

    const id = Number(req.params.id)

    const product = products.find((p) => p.id === id)

    res.send(product)

})

routes.post('/', (req, res) => {

    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        category: req.body.category,
        price: req.body.price
    }

    products.push(newProduct)

    res.send("Product Added Successfully")

})

export default routes ;