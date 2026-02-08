import { useEffect, useState } from "react";
import GlassCard from "./components/GlassCard";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/notes")
      .then(res => res.json())
      .then(data => setNotes(data));
  }, []);

  const addNote = async () => {
    if (!text.trim()) return;

    const res = await fetch("http://localhost:5000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    const newNote = await res.json();
    setNotes([newNote, ...notes]);
    setText("");
  };

  return (
    <div className="container">
      <h1>AuraNotes</h1>

      <div className="input-box">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Drop a thought…"
        />
        <button onClick={addNote}>Add</button>
      </div>

      <div className="masonry">
        {notes.map(note => (
          <GlassCard key={note.id} text={note.text} />
        ))}
      </div>
    </div>
  );
}

export default App;
