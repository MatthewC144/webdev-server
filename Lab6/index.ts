import mongoose from "mongoose";
import TodosDao from "./dao";

export default function Lab6(app) {
  const dao = TodosDao();

  const status = (req, res) => {
    res.json({
      mongo: mongoose.connection.readyState === 1,
      database: mongoose.connection.name,
    });
  };

  const findTodos = async (req, res) => {
    const completed = req.query.completed;
    const todos = await dao.findTodos(
      completed === undefined ? undefined : completed === "true",
    );
    res.json(todos);
  };

  const findTodoById = async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    res.json(todo);
  };

  const createTodo = async (req, res) => {
    const todo = await dao.createTodo(req.body);
    res.json(todo);
  };

  const updateTodo = async (req, res) => {
    const status = await dao.updateTodo(req.params.todoId, req.body);
    res.json(status);
  };

  const deleteTodo = async (req, res) => {
    const status = await dao.deleteTodo(req.params.todoId);
    res.json(status);
  };

  app.get("/lab6/status", status);
  app.get("/lab6/todos", findTodos);
  app.get("/lab6/todos/:todoId", findTodoById);
  app.post("/lab6/todos", createTodo);
  app.put("/lab6/todos/:todoId", updateTodo);
  app.delete("/lab6/todos/:todoId", deleteTodo);
}
