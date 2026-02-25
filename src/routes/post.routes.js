const express = require('express')
const router = express.Router()
const upload = require('../middlewares/upload')
const {isAuthenticated, isPostAuthor} = require('../middlewares/auth')

const { fetchPosts, fetchPost, fetchCommentsOfPost, fetchSharesOfPost, 
  createPost, updatePost, deletePost, togglePostLike, incrementPostViewCount } = require('../controllers/post.controllers')

//middleware will be applied to all routes in this file
router.use(isAuthenticated)

router.get('/posts', fetchPosts)
router.get('/posts/:id', fetchPost)
router.get('/posts/:id/comments', fetchCommentsOfPost)
router.get('/posts/:id/shares', fetchSharesOfPost)
router.post('/posts', upload.fields([{name: 'image1'}, {name: 'image2'}, {name: 'image3'}, {name: 'image4'}]), createPost)
router.patch('/posts/:id', isPostAuthor, upload.fields([{name: 'image1'}, {name: 'image2'}, {name: 'image3'}, {name: 'image4'}]), updatePost)
router.delete('/posts/:id', isPostAuthor, deletePost)
router.post('/posts/:id/like-toggle', togglePostLike)
router.post('/posts/:id/view', incrementPostViewCount)

module.exports = router
