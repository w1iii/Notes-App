import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [data, setData] = useState([]); // ✅ plain array
  const [inputValue, setNewValue] = useState('');

  // 🟩 FETCH ALL NOTES
  useEffect(() => {
    fetch('http://localhost:5000/users')
      .then(response => response.json())
      .then(data => {
        console.log("Fetched data:", data);
        setData(data); // ✅ directly store the array
      })
      .catch(err => console.error("Error fetching:", err));
  }, []);

  // 🟩 ADD NEW NOTE
  function handleClick() {
    if (!inputValue.trim()) return; 

    fetch('http://localhost:5000/users/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ content: inputValue }),
    })
      .then(response => response.json())
      .then(newItem => {
        // ✅ append to array directly
        setData(prev => [...prev, newItem]);
        setNewValue('');
      })
      .catch(err => console.log('Error adding item:', err));
  }

  // 🟩 DELETE NOTE
  function handleDelete(id) {
    console.log('Deleting note with id:', id);

    fetch(`http://localhost:5000/users/delete/${id}`, {
      method: 'DELETE',
    })
      .then(response => {
        if (!response.ok) throw new Error('Delete failed.');
        return response.json();
      })
      .then(() => {
        // ✅ filter out the deleted note
        setData(prev => prev.filter(note => note.id !== id));
      })
      .catch(err => console.log('Error deleting:', err));
  }

  return (
    <div className="container">
      <div className="input-container">
        <input
          id="input"
          type="text"
          value={inputValue}
          onChange={e => setNewValue(e.target.value)}
        />
        <button onClick={handleClick}> + </button>
      </div>

      <div className="list-container">
        {data.length === 0 ? (
          <p>listening...</p>
        ) : (
          data.map(note => (
            <li key={note.id}>
              {note.content}
              <button onClick={() => handleDelete(note.id)}>Delete</button>
            </li>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
