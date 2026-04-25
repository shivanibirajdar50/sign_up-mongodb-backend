const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')

const connectDB = require('./utils/db')
const userRoute = require('./routes/userRoute')
const studentRoute = require('./routes/studentRoute')

const server = express()

server.use(cors())
server.use(bodyParser.json())

connectDB()

server.use('/api', userRoute)
server.use('/api/student', studentRoute)

server.listen(5050, () => {
  console.log('Server started on port 5050')
})