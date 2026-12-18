import express from 'express'

const routes = express.Router()

let products = [
    { id: 1, name: "Samsung", category: "mobile", price: 20000 },
    { id: 2, name: "iPhone", category: "mobile", price: 60000 },
    { id: 3, name: "Laptop", category: "electronics", price: 45000 },
    { id: 4, name: "Headphones", category: "electronics", price: 2000 }
]



routes.get('/', (req, res) => {

    const category = req.query.category

    if (category) {

        const result = products.filter((p) => p.category === category)

        res.json(result)

    }
    else {

        res.json(products)

    }

})


routes.get('/:id', (req, res) => {

    const id = Number(req.params.id)

    const product = products.find((p) => p.id === id)

    if (product) {
        res.json(product)
    }
    else {
        res.status(404).json({ message: "Product Not Found" })
    }

})


routes.post('/', (req, res) => {

    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        category: req.body.category,
        price: req.body.price
    }

    products.push(newProduct)

    res.json({
        message: "Product Added Successfully",
        data: newProduct
    })

})

export default routes