const db = require('../config/db')

exports.getAllVideos = (req, res) => {
  const {search = ''} = req.query

  db.query(
    'SELECT * FROM videos WHERE title LIKE ?',
    [`%${search}%`],
    (err, results) => {
      if (err) return res.status(500).json(err)

      res.json({
        videos: results,
      })
    },
  )
}

exports.getGamingVideos = (req, res) => {
  db.query(
    "SELECT * FROM videos WHERE category='gaming'",
    (err, results) => {
      res.json({videos: results})
    },
  )
}

exports.getTrendingVideos = (req, res) => {
  db.query(
    "SELECT * FROM videos WHERE category='trending'",
    (err, results) => {
      res.json({videos: results})
    },
  )
}