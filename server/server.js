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

pool.query('SELECT NOW()', (err, res) => {
  if (err) console.error('❌ DB Connection Failed:', err.message);
  else console.log('✅ DB Connected:', res.rows[0]);
});

app.use(express.json());

app.use(cors())


// Load Database

app.get('/users', async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM notes ORDER BY id ASC");
    res.json(result.rows); // send full objects {id, content, created_at}
  } catch (err) {
    console.error("Error fetching data:", err);
    res.status(500).json({ error: "Database error" });
  }
});


// Add new item on the list

app.post('/users/add', async (req, res) => {
  const {content}  = req.body;

  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'Content required' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO notes (content) VALUES ($1) RETURNING *',
      [content.trim()]
    );
    res.status(201).json(result.rows[0]); // send the newly added row
  } catch (err) {
    console.error('Error adding content:', err);
    res.status(500).json({ error: 'Database error' });
    console.log(content)
  }
});

app.delete('/users/delete/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM notes WHERE id = $1', [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.status(200).json({ message: 'Deleted successfully' });
  } catch (err) {
    console.error('Error deleting content:', err);
    res.status(500).json({ error: 'Database error' });
  }
});


app.listen(PORT, (req,res) => {
    console.log("listening to port", PORT)
})