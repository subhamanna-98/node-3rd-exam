require('dotenv').config()
const express = require('express')
const ejs = require ('ejs')
const DbCon = require('./app/config/db')
const path=require('path')
const cors=require('cors')
const app = express()

DbCon()
app.use(cors())

app.set('view engine','ejs')
app.set('views', 'views')

app.use(express.static('public'))

app.use('uploads',express.static(path.join(__dirname,'/uploads')))
app.use('/uploads',express.static('uploads')); 

app.use(express.json())




const ApiRouter = require('./app/routes/ApiRoutes')
app.use('/api',ApiRouter)

const authrouter = require('./app/routes/auth.router')
app.use('/api',authrouter)

const profileRouter= require('./app/routes/profile.router')
app.use('/api',profileRouter)

const PORT = 6006
app.listen(PORT,() => {
    console.log(`server is running ${PORT}`);
    
})


