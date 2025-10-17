import React, { useState, useEffect } from "react";

// Componente TodoItem
function TodoItem({ task, onToggle, onDelete, onEditStart, onEditChange, onEditSave, editingTaskId, editingTaskText }) {
  return (
    <li style={{ textDecoration: task.completed ? "line-through" : "none" }}>
      {editingTaskId === task.id ? (
        <input
          type="text"
          value={editingTaskText}
          onChange={(e) => onEditChange(e.target.value)}
          onBlur={onEditSave}
          onKeyDown={(e) => e.key === "Enter" && onEditSave()}
          autoFocus
        />
      ) : (
        <span onDoubleClick={() => onEditStart(task.id, task.text)}>
          {task.text}
        </span>
      )}

      <div>
        <button onClick={() => onToggle(task.id)}>
          {task.completed ? "Desmarcar" : "Completar"}
        </button>
        <button onClick={() => onDelete(task.id)}>Eliminar</button>
      </div>
    </li>
  );
}

function App() {
  // Estado inicial con localStorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, text: "Aprender React", completed: false },
          { id: 2, text: "Hacer la compra", completed: true },
        ];
  });

  const [newTaskText, setNewTaskText] = useState("");

  // Estados para edición
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskText, setEditingTaskText] = useState("");

  // Estado para filtro
  const [filter, setFilter] = useState("all"); // all | active | completed

  // Guardar en localStorage cuando cambien tareas
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Agregar nueva tarea
  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTaskText.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: newTaskText,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setNewTaskText("");
  };

  // Completar tarea
  const toggleTaskCompletion = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Eliminar tarea
  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  // Iniciar edición
  const handleEditStart = (taskId, text) => {
    setEditingTaskId(taskId);
    setEditingTaskText(text);
  };

  // Cambiar texto mientras escribo
  const handleEditChange = (text) => {
    setEditingTaskText(text);
  };

  // Guardar edición
  const handleEditSave = () => {
    setTasks(
      tasks.map((task) =>
        task.id === editingTaskId ? { ...task, text: editingTaskText } : task
      )
    );
    setEditingTaskId(null);
    setEditingTaskText("");
  };

  // Filtrar tareas según estado
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // "all"
  });

  return (
    <main>
      <h1>Mis Tareas</h1>

      {/* Formulario */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
        />
        <button type="submit">Agregar tarea</button>
      </form>

      {/* Botones de filtro */}
<div className="filter-buttons">
  <button
    onClick={() => setFilter("all")}
    className={filter === "all" ? "active" : ""}
  >
    Todas
  </button>
  <button
    onClick={() => setFilter("active")}
    className={filter === "active" ? "active" : ""}
  >
    Pendientes
  </button>
  <button
    onClick={() => setFilter("completed")}
    className={filter === "completed" ? "active" : ""}
  >
    Completadas
  </button>
</div>


      {/* Lista de tareas */}
      <section>
        <h2>Lista de Tareas</h2>
        <ul>
          {filteredTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onToggle={toggleTaskCompletion}
              onDelete={deleteTask}
              onEditStart={handleEditStart}
              onEditChange={handleEditChange}
              onEditSave={handleEditSave}
              editingTaskId={editingTaskId}
              editingTaskText={editingTaskText}
            />
          ))}
        </ul>
      </section>

      <footer>
        <p>Creado por: Daniel Acosta Silva y Lenny Chilito Lozada</p>
      </footer>
    </main>
  );
}

export default App;
