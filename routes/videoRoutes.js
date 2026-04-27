const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')

const {
  getAllVideos,
  getGamingVideos,
  getTrendingVideos,
} = require('../controllers/videoController')

router.get('/videos/all', auth, getAllVideos)
router.get('/videos/gaming', auth, getGamingVideos)
router.get('/videos/trending', auth, getTrendingVideos)

module.exports = router