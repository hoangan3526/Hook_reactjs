import { useStore } from "./Store";
import { action } from "./Store";

function App() {
  const [state, dispatch] = useStore();
  const { todos, todoInput } = state;
  console.log(todoInput);
  const handelAddTodo = () => {
    dispatch(action.AddTodo(todoInput));
  };
  return (
    <div>
      <input
        value={todoInput}
        placeholder="Todo Enter..."
        onChange={(e) => dispatch(action.setTodoInput(e.target.value))}
      />
      <button onClick={handelAddTodo}>ADD</button>

      <ul>
        {todos.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
export default App;
