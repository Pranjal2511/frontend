import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, toggleTodo } from "./action";

export default function Todo() {
    const [text, setText] = useState("");
    const dispatch = useDispatch();
    const todos = useSelector((state) => state.list);
    return (
    <div>
        <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
        />
        <button onClick={() => {
        if (text.trim() === "") return;
        dispatch(addTodo(text));
        setText("");
        }}>
        Add
        </button>
        {todos.map((t) => (
        <div key={t.id}>
            <span
            onClick={() => dispatch(toggleTodo(t.id))}
            style={{
                textDecoration: t.completed ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px"
            }}
            >
            {t.text}
            </span>
            <button onClick={() => dispatch(deleteTodo(t.id))}>
            delete
            </button>
        </div>
    ))}
    </div>
    );
}