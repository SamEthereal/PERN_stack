import express, { Router } from "express";
import bcrypt, { hash } from "bcryptjs";
import jwt from "jsonwebtoken"

import db from "../../db.js"

const router = Router();

router.post('/register', (req,res)=>{
    const {username , password } = req.body;
    console.log(username, password)
    const hashedPassword = bcrypt.hashSync(password , 8)
    
    try {
        const insertUser = db.prepare(`INSERT INTO users (username ,password) VALUES (?,?)`)
        const result = insertUser.run(username,hashedPassword)
        const defaultTodo = "Add your first ..."
        const insertTodo = db.prepare(`INSERT INTO todos (user_id ,task) VALUES (?,?)`)
        insertTodo.run(result.lastInsertRowid,defaultTodo)

        const token = jwt.sign ( {id: result.lastInsertRowid}, process.env.JWT_SECRET , {expiresIn:"1h"})
        return res.json({token})
    }
    catch (err){
        console.log('Registration error:', err.message)
        
        // Check if it's a duplicate username error
        if (err.message.includes('UNIQUE constraint failed: users.username')) {
            return res.status(409).json({ message: 'Username already exists' })
        }
        
        // Other errors
        return res.status(503).json({ message: 'Server error', error: err.message })
    }



   
    
})

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    try {
        const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordValid = bcrypt.compareSync(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.json({ token });
    } catch (err) {
        console.log(err.message);
        res.sendStatus(503);
    }
});
    
//     try {
//         const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
        
//         if (!user) {
//             return res.status(404).json({ message: 'User not found' });
//         }
        
//         const isPasswordValid = bcrypt.compareSync(password, user.password);
        
//         if (!isPasswordValid) {
//             return res.status(401).json({ message: 'Invalid password' });
//         }
        
//         const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
//         return res.json({ token });
//     } catch (err) {
//         console.log(err.message);
//         return res.sendStatus(503);
//     }
// })


export default router;