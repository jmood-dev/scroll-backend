const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

const userRoutes = require('./src/routes/user.routes')
const postRoutes = require('./src/routes/post.routes')
const commentRoutes = require('./src/routes/comment.routes')
const messageRoutes = require('./src/routes/message.routes')
const listRoutes = require('./src/routes/list.routes')

const app = express()

app.use(express.urlencoded({extende: false}))
app.use('/uploads', express.static('uploads'))
app.use(express.static('src'))

app.use('', userRoutes)
app.use('', postRoutes)
app.use('', commentRoutes)
app.use('', messageRoutes)
app.use('', listRoutes)

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Social Media API',
    now: new Date()
  })
})

mongoose.connect(process.env.MONGODB_URL)
  .then(() => {
    console.log('✅ MongoDB connected successfully')
    app.listen(process.env.PORT, () => {
      console.log(`✅ Server is running on ${process.env.PORT}`)
    })
  })
  .catch(error => {
    console.log('❌ DB connectoin error: ', error)
    process.exit(1)
  })
