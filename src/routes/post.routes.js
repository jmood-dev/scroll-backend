const express = require('express')
const router = express.Router()
const upload = require('../middlewares/upload')
const {isAuthenticated, isPostAuthor, optionalAuthentication} = require('../middlewares/auth')

const { fetchPosts, fetchPost, fetchCommentsOfPost, fetchSharesOfPost, 
  createPost, updatePost, deletePost, likePostAction, incrementPostViewCount } = require('../controllers/post.controllers')

router.get('/posts', optionalAuthentication, fetchPosts)
router.get('/posts/:id', fetchPost)
router.get('/posts/:id/comments', fetchCommentsOfPost)
router.get('/posts/:id/shares', fetchSharesOfPost)
router.post('/posts', isAuthenticated, upload.fields([{name: 'image1'}, {name: 'image2'}, {name: 'image3'}, {name: 'image4'}]), createPost)
router.patch('/posts/:id', isAuthenticated, isPostAuthor, upload.fields([{name: 'image1'}, {name: 'image2'}, {name: 'image3'}, {name: 'image4'}]), updatePost)
router.delete('/posts/:id', isAuthenticated, isPostAuthor, deletePost)
router.post('/posts/:id/like', isAuthenticated, likePostAction)
router.post('/posts/:id/view', incrementPostViewCount)

module.exports = router
