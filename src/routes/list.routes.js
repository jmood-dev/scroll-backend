const express = require('express')
const router = express.Router()
const {isAuthenticated} = require('../middlewares/auth')

const { fetchLists, createList, updateList, deleteList, memberListAction } = require('../controllers/list.controllers')

//middleware will be applied to all routes in this file
router.use(isAuthenticated)

router.get('/lists', fetchLists)
router.post('/lists', createList)
router.patch('/lists/:id', updateList)
router.delete('/lists/:id', deleteList)
router.post('/lists/:id/members', memberListAction)

module.exports = router
