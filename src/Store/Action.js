import { SET_TODO_INPUT, ADD_TODO } from "./Contant";
const setTodoInput = (payload) => {
  return {
    type: SET_TODO_INPUT,
    payload,
  };
};
const AddTodo = (payload) => {
  return {
    type: ADD_TODO,
    payload,
  };
};

export { setTodoInput, AddTodo };
