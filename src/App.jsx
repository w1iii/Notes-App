import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState( {content: []} )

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

  return (
    <>
      <div className="container">
        <div className="input-container">
          <input type="text"></input>  
          <button>+</button>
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
