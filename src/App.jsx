import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addtodo, deletetodo, toggle } from "./redux/action";

function App() {
  const [text, setText] = useState("");

  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todo);

  return (
    <div>
      <h2>Todo App</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={() => {
        if (text.trim() === "") return;
        dispatch(addtodo(text));
        setText("");
      }}>
        Add
      </button>

      {todos.map((item) => (
        <div key={item.id}>
          <span
            onClick={() => dispatch(toggle(item.id))}
            style={{
              cursor: "pointer",
              textDecoration: item.completed ? "line-through" : "none"
            }}
          >
            {item.text}
          </span>

          <button onClick={() => dispatch(deletetodo(item.id))}>
            X
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;