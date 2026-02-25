const express = require('express')
const router = express.Router()
const {isAuthenticated} = require('../middlewares/auth')

const { fetchMessages, sendMessage, updateMessage, deleteMessage } = require('../controllers/message.controllers')

//middleware will be applied to all routes in this file
router.use(isAuthenticated)

router.get('/messages', fetchMessages)
router.post('/messages', sendMessage)
router.patch('/messages/:id', updateMessage)
router.delete('/messages/:id', deleteMessage)

module.exports = router
