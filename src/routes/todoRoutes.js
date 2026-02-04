import express, { Router } from "express";
import db from "../../db.js";


const router =  Router();

router.get('/todos', (req, res) => {
    const getTodos = db.prepare('SELECT * FROM todos WHERE user_id = ?').all(req.userId)
    res.json(getTodos)
})

router.post('/todos', (req, res) => {
    const { task } = req.body
    const insertTodo = db.prepare('INSERT INTO todos (user_id, task) VALUES (?, ?)')
    insertTodo.run(req.userId, task)
    res.json({ message: "Todo added" })
})

router.put('/todos/:id', (req, res) => {
    const { completed } = req.body
    const { id } = req.params
    const updateTodo = db.prepare('UPDATE todos SET completed = ? WHERE id = ?')
    updateTodo.run(completed, id)
    res.json({ message: "Todo updated" })
})

router.delete('/todos/:id', (req, res) => {
    const { id } = req.params
    const deleteTodo = db.prepare('DELETE FROM todos WHERE id = ? AND user_id = ?')
    deleteTodo.run(id, req.userId)
    res.json({ message: "Todo deleted" })
})

export default router
