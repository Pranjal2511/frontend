import { ADD_TODO, DELETE_TODO, TOGGLE } from "./action";

const initialState = {
  todo: []
};

export const todoReducer = (state = initialState, action) => {
  switch (action.type) {

    case ADD_TODO:
      return {
        ...state,
        todo: [
          ...state.todo,
          { id: Date.now(), text: action.payload, completed: false }
        ]
      };

    case DELETE_TODO:
      return {
        ...state,
        todo: state.todo.filter((t) => t.id !== action.payload)
      };

    case TOGGLE:
      return {
        ...state,
        todo: state.todo.map((t) =>
          t.id === action.payload
            ? { ...t, completed: !t.completed }
            : t
        )
      };

    default:
      return state;
  }
};