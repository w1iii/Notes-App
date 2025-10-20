import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState( {content: []} )
  const [inputValue, setNewValue] = useState ('')

  useEffect(() => {
    fetch('http://localhost:5000/users').then(
      response => response.json()
    ).then(
      data => {
        console.log("Fetched data:", data); // 👈 helpful for debugging
        setData(data)
      }
    ).catch(err => console.error("Error fetching:", err));
  }, [])


  function handleClick(){
    if (!inputValue.trim('')) return

    fetch('http://localhost:5000/users/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ content: inputValue}),
    }).then(
      response => response.json()
    ).then(
      newItem => {
        setData(prev => ({
          content:[...prev.content, newItem.content ]
      }))
      setNewValue('')
    }
    ).catch(err => console.log('Error adding item', err))
  }

  return (
    <>
      <div className="container">
        <div className="input-container">
          <input 
            id="input" 
            type="text"
            value = {inputValue}
            onChange = {e => setNewValue(e.target.value)} 
            ></input>  
          <button onClick={handleClick}> + </button>
        </div> 
        <div className="list-container">

          {data.content.length === 0 ? (
            <p>listening...</p>
          ) : (
          data.content.map((content, i) => (
              <li key={i}>{content}</li>
            ))
          )}
        </div>
      </div>
    </>
  )
}

export default App
