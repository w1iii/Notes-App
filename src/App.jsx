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
      <div>
         {data.content.length === 0 ? (
          <p>listening...</p>
      ) : (
        data.content.map((content, i) => (
        <p key={i}>{content}</p>
      ))
      )}
      </div>
    </>
  )
}

export default App
