const db = require('../database/connection');

async function list() {
  const result = await db.query('SELECT * FROM books ORDER BY id');
  return result.rows;
}

async function getById(id) {
  const result = await db.query('SELECT * FROM books WHERE id = $1', [id]);
  return result.rows[0] || null;
}

async function create({ title, price }) {
  const result = await db.query(
    'INSERT INTO books (title, price) VALUES ($1, $2) RETURNING *',
    [title, price]
  );
  return result.rows[0];
}

async function replace(id, { title, price }) {
  const result = await db.query(
    `UPDATE books 
     SET title = $1, price = $2, updated_at = CURRENT_TIMESTAMP 
     WHERE id = $3 
     RETURNING *`,
    [title, price, id]
  );
  return result.rows[0] || null;
}

async function patch(id, delta) {
  const fields = Object.keys(delta);
  if (fields.length === 0) return null;

  const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
  const values = fields.map(field => delta[field]);
  values.push(id); // Для WHERE id = $...

  const result = await db.query(
    `UPDATE books 
     SET ${setClause}, updated_at = CURRENT_TIMESTAMP 
     WHERE id = $${fields.length + 1} 
     RETURNING *`,
    values
  );
  return result.rows[0] || null;
}

async function remove(id) {
  const result = await db.query('DELETE FROM books WHERE id = $1 RETURNING id', [id]);
  return result.rowCount > 0;
}

module.exports = { list, getById, create, replace, patch, remove };