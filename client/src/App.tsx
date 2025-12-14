import { useState } from "react";

function App() {
  const [todos, setTodos] = useState<string[]>([]);
  const [input, setInput] = useState<string>("");

  const addTodo = (): void => {
    if (!input.trim()) return;
    setTodos([...todos, input]);
    setInput("");
  };

  const deleteTodo = (index: number): void => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div style={styles.container}>
      <h1>Simple Todo List</h1>

      <div style={styles.inputRow}>
        <input
          style={styles.input}
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setInput(e.target.value)
          }
          placeholder="Enter todo..."
        />
        <button style={styles.addBtn} onClick={addTodo}>
          Add
        </button>
      </div>

      <ul style={styles.list}>
        {todos.map((todo: string, index: number) => (
          <li key={index} style={styles.listItem}>
            <span>{todo}</span>
            <button style={styles.delBtn} onClick={() => deleteTodo(index)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface Styles {
  container: React.CSSProperties;
  inputRow: React.CSSProperties;
  input: React.CSSProperties;
  addBtn: React.CSSProperties;
  list: React.CSSProperties;
  listItem: React.CSSProperties;
  delBtn: React.CSSProperties;
}

const styles: Styles = {
  container: {
    width: "400px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
  },
  inputRow: { display: "flex", gap: "10px" },
  input: {
    flex: 1,
    padding: "10px",
    fontSize: "16px",
    border: "1px solid #ddd",
    borderRadius: "5px",
  },
  addBtn: {
    padding: "10px 15px",
    fontSize: "16px",
    cursor: "pointer",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
  },
  list: { listStyle: "none", padding: 0, marginTop: "20px" },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    background: "#f4f4f4",
    borderRadius: "5px",
    marginBottom: "10px",
  },
  delBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "4px 8px",
    cursor: "pointer",
    borderRadius: "5px",
  },
};

export default App;
