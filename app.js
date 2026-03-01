const express = require('express');
const app = express();
app.use(express.json());

let todos = [
    { id: 1, task: 'Learn Node.js', completed: false },
    { id: 2, task: 'Build CRUD API', completed: false},
];

app.get('/todos', (req, res) => {
    res.status(200).json(todos);
});


app.post('/todos', (req, res) => {
    const newTodo = { id: todos.length + 1, ...req.body };
    todos.push(newTodo);
    res.statue(201).json(newTodo);
});


app.patch('/todos/:id', (req, res) => {
    const todo = todos.find((t) => t.id === parseInt(req.params.id));
    if (!todo) return res.status(404).json({ message: 'Todo not found'});
    Object.assign(todo, (req.body));
    res.status(200).json(todo);
});

app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initiallength = todos.length;
    todos = todos.filter((t) => t.id !== id);
    if (todos.length === initiallength)
        return res.status(404).json({error: 'Not found'});
    res.status(204).send();
});


app.use((err, req,res, next) => {
    res.status(500).json({error: 'server error!'});
});

const PORT = process.env.PORT || 3000


app.listen(PORT, () => {
    console.log(`APP is listening o Port ${PORT}`);
});