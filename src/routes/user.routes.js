const express = require('express')
const router = express.Router()
const upload = require('../middlewares/upload')
const {isAuthenticated, isProfileOwner} = require('../middlewares/auth')

const { fetchUsers, createUser, signUpUser, signInUser, updateUser, updateCredentials, followUser, deleteUser, 
  savePostAction, pinPostAction, fetchSavedPosts } = require('../controllers/user.controllers')

router.get('/users', fetchUsers)
router.get('/users/:id', fetchUsers)
router.get('/users/:id/full', isAuthenticated, isProfileOwner, fetchUsers)
router.post('/users', upload.fields([{name: 'profileImg'}, {name: 'headerImg'}]), createUser)
router.post('/users/signup', upload.fields([{name: 'profileImg'}, {name: 'headerImg'}]), signUpUser)
router.post('/users/signin', signInUser)
router.patch('/users/:id', isAuthenticated, isProfileOwner, upload.fields([{name: 'profileImg'}, {name: 'headerImg'}]), updateUser)
router.patch('/users/:id/credentials', isAuthenticated, isProfileOwner, updateCredentials)
router.patch('/users/:id/follow/:followid', isAuthenticated, isProfileOwner, followUser)
router.patch('/users/:id/savepost/:postid', isAuthenticated, isProfileOwner, savePostAction)
router.patch('/users/:id/pinpost/:postid', isAuthenticated, isProfileOwner, pinPostAction)
router.get('/users/:id/savedposts', isAuthenticated, isProfileOwner, fetchSavedPosts)
router.delete('/users/:id', isAuthenticated, isProfileOwner, deleteUser)

module.exports = router
