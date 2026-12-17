import express from 'express'
import connectDB from './config/db.js'
import employeeRoutes from './routes/employee.routes.js'

const app =express()

//Connect to Database
connectDB()
app.use(express.json())
app.use('api/v1/employees',employeeRoutes)

const PORT = process.env.PORT || 5000
app.listen(process.env.PORT,()=> {
    console.log("Server is Running...")
})