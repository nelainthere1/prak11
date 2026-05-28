import { useState } from "react";
import ActivityItem from "./ActivityItem";

function App() {
  const [activities, setActivities] = useState([
    { id: 1, text: "Belajar React" },
    { id: 2, text: "Mengerjakan Praktikum" },
  ]);
  const [input, setInput] = useState("");

  function handleAdd() {
    if (input.trim() === "") return;
    setActivities([...activities, { id: Date.now(), text: input.trim() }]);
    setInput("");
  }

  function handleDelete(id) {
    setActivities(activities.filter((a) => a.id !== id));
  }

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", fontFamily: "sans-serif", padding: "0 16px" }}>
      <h1>Daftar Aktivitas Mahasiswa</h1>

      <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Tambah aktivitas baru..."
          style={{ flex: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button onClick={handleAdd} style={{ padding: "8px 16px", background: "#2ecc71", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Tambah
        </button>
      </div>

      {activities.length === 0 ? (
        <p style={{ color: "#888" }}>Belum ada aktivitas</p>
      ) : (
        <>
          <p>Jumlah aktivitas: {activities.length}</p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {activities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} onDelete={handleDelete} />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
