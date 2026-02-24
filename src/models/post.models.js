const mongoose = require('mongoose')
const User = require('./user.models')

const postSchema = mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  text: {
    type: String,
    required: true,
    minLength: 1
  },
  images: [{
    type: String
  }],
  viewCount: {
    type: Number
  },
  commentCount: {
    type: Number
  },
  shareCount: {
    type: Number
  },
  saveCount: {
    type: Number
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
})

const Post = mongoose.model('Post', postSchema)

module.exports = Post
