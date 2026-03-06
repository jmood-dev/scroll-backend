const jwt = require('jsonwebtoken')
const User = require('../models/user.models')
const Post = require('../models/post.models')
const Comment = require('../models/comment.models')
const { strBool } = require('../util/utils')
const Invalidation = require('../models/invalidation.models')

//Authentication middleware
const isAuthenticated = async (req, res, next) => {
  if (!strBool(process.env.AUTH)) {
    req._id = (await User.findOne({username: req.headers.username}))._id
    next()
    return
  }

  try {
    const {token} = req.headers
    const {_id, iat} = jwt.verify(token, process.env.JWT_SECRET_KEY)
    
    const invalidation = await Invalidation.findOne({userId: _id})
    if (invalidation && iat*1000 < invalidation.minIat) {
      return res.status(401).send("Token is expired. Please sign in again.")
    }
    
    req._id = _id
    next()
  } catch (error) {
    console.log(error)
    return res.status(401).send("Authentication failed. Please log in first!")
  }
}

const optionalAuthentication = async (req, res, next) => {
  if (!strBool(process.env.AUTH)) {
    req._id = (await User.findOne({username: req.headers.username}))._id
    next()
    return
  }
  const {token} = req.headers
  if (token) {
    try {
      const {_id} = jwt.verify(token, process.env.JWT_SECRET_KEY)
      req._id = _id
    } catch (error) {
      console.log(error)
      return res.status(401).send("Authentication failed. Please log in first!")
    }
  }
  next()
}

//Authorization middleware
const isProfileOwner = (req, res, next) => {
  if (!strBool(process.env.AUTH)) {
    next()
    return
  }

  const currentUserId = req._id
  if (currentUserId != req.params.id) {
    return res.status(403).send("Authorization failed. You are not the owner of this profile.")
  }
  next()
}

const isResourceOwner = (Model, field) => {
  return async (req, res, next) => {
    if (!strBool(process.env.AUTH)) {
      next()
      return
    }

    try {
      const currentUserId = req._id
      const resourceId = req.params.id

      const resource = await Model.findById(resourceId)
      if (!resource) {
        return res.status(400).send("Resource does not exist")
      }

      if (currentUserId != resource[field]) {
        return res.status(403).send("Authorization failed. You are not the owner of this resource.")
      }
      next()
    } catch (error) {
      console.log(error)
      return res.status(500).send("Something went wrong")
    }
  }
}

module.exports = {isAuthenticated, optionalAuthentication, isProfileOwner, isResourceOwner}
