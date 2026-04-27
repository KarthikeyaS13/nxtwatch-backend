const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/authRoutes')
const videoRoutes = require('./routes/videoRoutes')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/', authRoutes)
app.use('/', videoRoutes)

module.exports = app