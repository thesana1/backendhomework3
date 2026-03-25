const express = require('express')
const userRouter = require('./users/users.router')

const app = express()

app.use(express.json())

app.use((req, res, next) => {
    console.log(req.method, req.url)
    next()
})

app.get('/', (req, res) => {
    res.send('hello world 123')
})

app.use('/users', userRouter)

app.use((err, req, res, next) => {
    console.log(err)
    res.status(500).json({
        success: false,
        message: "server error"
    })
})

app.listen(3000, () => {
    console.log('server running on http://localhost:3000')
})