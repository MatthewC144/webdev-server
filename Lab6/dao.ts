import { v4 as uuidv4 } from "uuid";
import model from "./model";

export default function TodosDao() {
  const findTodos = (completed?: boolean) =>
    completed === undefined ? model.find() : model.find({ completed });
  const findTodoById = (todoId) => model.findById(todoId);
  const createTodo = (todo) => model.create({ ...todo, _id: uuidv4() });
  const updateTodo = (todoId, updates) =>
    model.updateOne({ _id: todoId }, { $set: updates });
  const deleteTodo = (todoId) => model.deleteOne({ _id: todoId });

  return {
    findTodos,
    findTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
  };
}
