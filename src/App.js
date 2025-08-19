import React, { useMemo, useState } from "react";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: "Work Projects",
      columns: [
        {
          id: 1,
          title: "To Do",
          tasks: [
            {
              id: 1,
              title: "Build Login Page",
              description: "Email/password with basic validation",
              tags: ["Frontend", "UI"],
              due: "20 Aug",
            },
            {
              id: 2,
              title: "Design Dashboard",
              description: "Wireframe analytics view",
              tags: ["Design"],
              due: "22 Aug",
            },
          ],
        },
        {
          id: 2,
          title: "In Progress",
          tasks: [
            {
              id: 3,
              title: "API Contract",
              description: "Define REST endpoints",
              tags: ["Backend"],
              due: "21 Aug",
            },
          ],
        },
        { id: 3, title: "Done", tasks: [] },
      ],
    },
    {
      id: 2,
      title: "Personal",
      columns: [
        { id: 1, title: "To Do", tasks: [] },
        {
          id: 2,
          title: "In Progress",
          tasks: [
            {
              id: 7,
              title: "Read ‘Clean Code’",
              description: "Finish chapters 1–3",
              tags: ["Learning"],
              due: "24 Aug",
            },
          ],
        },
        { id: 3, title: "Done", tasks: [] },
      ],
    },
  ]);

  const [newBoardTitle, setNewBoardTitle] = useState("");

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const addBoard = () => {
    if (!newBoardTitle.trim()) return;
    const now = Date.now();
    const newBoard = {
      id: now,
      title: newBoardTitle.trim(),
      columns: [
        { id: 1, title: "To Do", tasks: [] },
        { id: 2, title: "In Progress", tasks: [] },
        { id: 3, title: "Done", tasks: [] },
      ],
    };
    setBoards((b) => [...b, newBoard]);
    setNewBoardTitle("");
  };

  const boardCount = useMemo(() => boards.length, [boards]);

  return (
    <div className="app" data-theme={theme}>
      <header className="topbar">
        <div className="brand">
          <span className="dot" />
          <h1>Kanban Board</h1>
        </div>

        <div className="actions">
          <div className="theme-toggle" onClick={toggleTheme} role="button" tabIndex={0}>
            <span className="thumb" />
            <span className="icon sun" aria-hidden>☀️</span>
            <span className="icon moon" aria-hidden>🌙</span>
          </div>
        </div>
      </header>

      <section className="new-board">
        <input
          className="input"
          type="text"
          placeholder="Create a new board…"
          value={newBoardTitle}
          onChange={(e) => setNewBoardTitle(e.target.value)}
        />
        <button className="btn primary" onClick={addBoard}>Add Board</button>
      </section>

      <main className="boards">
        {boards.map((board) => (
          <Board key={board.id} board={board} setBoards={setBoards} />
        ))}
      </main>
    </div>
  );
}

function Board({ board, setBoards }) {
  const [showFormForCol, setShowFormForCol] = useState(null);
  const [draft, setDraft] = useState({ title: "", description: "", tags: "" });

  const addTask = (colId) => {
    if (!draft.title.trim()) return;
    const newTask = {
      id: Date.now(),
      title: draft.title.trim(),
      description: draft.description.trim(),
      tags: draft.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      due: "TBD",
    };

    const updatedBoard = {
      ...board,
      columns: board.columns.map((c) =>
        c.id === colId ? { ...c, tasks: [...c.tasks, newTask] } : c
      ),
    };
    setBoards((prev) => prev.map((b) => (b.id === board.id ? updatedBoard : b)));
    setDraft({ title: "", description: "", tags: "" });
    setShowFormForCol(null);
  };

  return (
    <section className="board">
      <header className="board-header">
        <h2>{board.title}</h2>
      </header>

      <div className="columns">
        {board.columns.map((col) => (
          <div className="column" key={col.id}>
            <div className="column-head">
              <h3>{col.title}</h3>
              <button
                className="chip add"
                onClick={() =>
                  setShowFormForCol((v) => (v === col.id ? null : col.id))
                }
              >
                + Add Task
              </button>
            </div>

            <div className="task-list">
              {col.tasks.map((t) => (
                <TaskCard key={t.id} task={t} />
              ))}
            </div>

            {showFormForCol === col.id && (
              <div className="add-form card">
                <input
                  className="input"
                  placeholder="Task title"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                />
                <textarea
                  className="input"
                  rows={3}
                  placeholder="Description"
                  value={draft.description}
                  onChange={(e) =>
                    setDraft({ ...draft, description: e.target.value })
                  }
                />
                <input
                  className="input"
                  placeholder="Tags (comma separated)"
                  value={draft.tags}
                  onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
                />
                <div className="form-actions">
                  <button className="btn primary" onClick={() => addTask(col.id)}>
                    Add
                  </button>
                  <button className="btn ghost" onClick={() => setShowFormForCol(null)}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function TaskCard({ task }) {
  return (
    <article className="task card">
      <header className="task-title">
        <h4>{task.title}</h4>
      </header>
      {task.description && <p className="task-desc">{task.description}</p>}

      {!!task.tags?.length && (
        <div className="tags">
          {task.tags.map((tag, i) => (
            <span key={i} className={`tag ${slug(tag)}`}>{tag}</span>
          ))}
        </div>
      )}

      <footer className="task-meta">
        <span className="due">
          <span className="dot small" />
          Due: {task.due}
        </span>
      </footer>
    </article>
  );
}

function slug(s) {
  return (s || "").toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export default App;
