import React, { useState, useEffect } from "react";
import { Medicine } from "./type";
import "./App.css";
import HeaderReminder from "./components/HeaderReminder";
import Footer from "./components/Footer";

function Reminder() {
  const [name, setName] = useState("");
  const [time, setTime] = useState("");
  const [list, setList] = useState<Medicine[]>([]);
  const [editId, setEditId] = useState<string | null>(null);
  const sound = new Audio("/sound/notification.mp3");

  useEffect(() => {
    const saved = localStorage.getItem("medicines");
    if (saved) setList(JSON.parse(saved));
  }, []);

  const saveToStorage = (data: Medicine[]) => {
    localStorage.setItem("medicines", JSON.stringify(data));
  };

  const addMedicine = () => {
    if (!name || !time) {
      alert("Enter medicine and time");
      return;
    }

    const newMed = {
      id: Date.now().toString(),
      name,
      time,
    };

    const updatedList = [...list, newMed];
    setList(updatedList);
    saveToStorage(updatedList);

    setName("");
    setTime("");
  };

  const deleteMedicine = (id: string) => {
    const updated = list.filter((m) => m.id !== id);
    setList(updated);
    saveToStorage(updated);
  };

  const startEdit = (med: Medicine) => {
    setEditId(med.id);
    setName(med.name);
    setTime(med.time);
  };

  const updateMedicine = () => {
    if (!editId) return;

    const updated = list.map((item) =>
      item.id === editId ? { ...item, name, time } : item
    );

    setList(updated);
    saveToStorage(updated);

    setEditId(null);
    setName("");
    setTime("");
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = now.toTimeString().slice(0, 5);
      const today = now.toISOString().slice(0, 10);

      const updatedList = list.map((med) => {
        if (med.time === currentTime && med.lastAlert !== today) {
          sound.play();
          alert(`⏰ Time to take your medicine: ${med.name}`);

          return { ...med, lastAlert: today };
        }
        return med;
      });

      setList(updatedList);
      saveToStorage(updatedList);
    }, 30000);

    return () => clearInterval(interval);
  }, [list]);

  return (
    <div className="app-container">

      {/* ⭐ ADD THIS LINE ⭐ */}
      <HeaderReminder  />

<div id="input-main">
  
      <input
        type="text"
        placeholder="Enter medicine name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="input-field"
      />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className="input-field"
      />

</div>
      {editId ? (
        <button onClick={updateMedicine} className="btn btn-update">
          Update Reminder
        </button>
      ) : (
        <button onClick={addMedicine} className="btn btn-add">
          Add Reminder
        </button>
      )}

      <div style={{ marginTop: "20px" }}>
        {list.map((med) => (
          <div className="card" key={med.id}>
            <div>
              <strong>{med.name}</strong>
              <div>{med.time}</div>
            </div>

            <div>
              <button
                onClick={() => startEdit(med)}
                className="card-btn btn-edit"
              >
                Edit
              </button>
              <button
                onClick={() => deleteMedicine(med.id)}
                className="card-btn btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
    
  );
}

export default Reminder;
