import express from 'express'
import cors from 'cors';    
import pkg from "pg";
const { Pool } = pkg;

const app = express()
const PORT = 5000

const pool = new Pool(
    {
        user: "postgres",       // your PostgreSQL username
        host: "localhost",      // same machine
        database: "notes_app",    // database name you created
        password: "luifranz2004", // your PostgreSQL password
        port: 5432, 
    }
)

app.use(cors())

app.get('/users', async(req, res) =>{
    try{
        const result = await pool.query("SELECT * FROM notes")
        const created = result.rows.map(row => row.created_at)
        const content = result.rows.map(row => row.content)
        res.json({ content })
    
    
    }catch(err){
        console.error("Error fetching data", err)
        res.status(500).json({error: "Database error"})
    }
})

app.post('/users/add', async (req, res) => {
  const { content } = req.body;

  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'Content required' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO users (content) VALUES ($1) RETURNING *',
      [content]
    );
    res.status(201).json(result.rows[0]); // send the newly added row
  } catch (err) {
    console.error('Error adding content:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(PORT, (req,res) => {
    console.log("listening to port", PORT)
})