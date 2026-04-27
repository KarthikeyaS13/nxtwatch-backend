const db = require('../config/db')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

exports.signup = async (req, res) => {
  const {username, password} = req.body

  const hashedPassword = await bcrypt.hash(password, 10)

  db.query(
    'INSERT INTO users (username, password) VALUES (?, ?)',
    [username, hashedPassword],
    (err, result) => {
      if (err) return res.status(500).json({error: err})

      res.json({message: 'User created'})
    },
  )
}

exports.login = (req, res) => {
  const {username, password} = req.body

  db.query(
    'SELECT * FROM users WHERE username=?',
    [username],
    async (err, results) => {
      if (results.length === 0) {
        return res.status(400).json({error_msg: 'Invalid username'})
      }

      const user = results[0]
      const isMatch = await bcrypt.compare(password, user.password)

      if (!isMatch) {
        return res.status(400).json({error_msg: 'Invalid password'})
      }

      const token = jwt.sign({id: user.id}, process.env.JWT_SECRET)

      res.json({jwt_token: token})
    },
  )
}