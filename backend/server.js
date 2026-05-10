import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { connectDB } from './config/db.js';
import authRoutes from './routes/user.route.js'
import noteRoutes from './routes/note.route.js'


const app = express();
dotenv.config()


// middlewares : 
app.use(express.json())
app.use(cors())


// Routes : 
app.use('/api/users', authRoutes)           // postman:  http://localhost:3003/api/users/register
app.use('/api/notes', noteRoutes)           //           http://localhost:3003/api/notes/    


/*
{
    "username" : "sam",
    "email" : "sam@gmail.com",
    "password" : "12345"
}

{
    "title" : "note title 5"
    "description" : "note description 5"
}

*/

// connect database : 

connectDB().then(() => {
    const port = process.env.PORT || 3003
    app.listen(port, () => {
        console.log(`Server running on http://localhost:${port}`);
    })
}).catch((error) => {
    console.log("Error : ", error); 
})