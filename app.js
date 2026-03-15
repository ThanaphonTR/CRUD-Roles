const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
    host: 'localhost', user: 'root', password: '', database: 'my_work'
});

app.get('/', (req, res) => {
    db.query('SELECT * FROM roles', (err, results) => {
        let rows = results ? results.map(r => `
            <tr>
                <td>${r.id}</td> 
                <td>${r.role_name}</td>
                <td><a href="/delete/${r.id}" class="btn-delete" onclick="return confirm('ยืนยันการลบ?')">[ลบ]</a></td>
            </tr>`).join('') : '';
        
        res.send(`
            <style>
                body { font-family: 'Kanit', sans-serif; background-color: #f0f2f5; display: flex; justify-content: center; padding-top: 50px; }
                .card { background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.1); width: 400px; }
                h2 { color: #1a73e8; margin-bottom: 20px; text-align: center; }
                form { display: flex; gap: 8px; margin-bottom: 25px; }
                input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 6px; outline: none; }
                button { background: #1a73e8; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: bold; }
                button:hover { background: #1557b0; }
                table { width: 100%; border-collapse: collapse; }
                th { text-align: left; color: #5f6368; border-bottom: 2px solid #f0f2f5; padding: 10px; }
                td { padding: 12px 10px; border-bottom: 1px solid #f0f2f5; }
                .btn-delete { color: #d93025; text-decoration: none; font-size: 0.9em; }
                .btn-delete:hover { text-decoration: underline; }
            </style>

            <div class="card">
                <h2>Roles Management</h2>
                <form action="/add" method="POST">
                    <input name="role_name" placeholder="เพิ่มชื่อสิทธิ์ใหม่..." required>
                    <button type="submit">เพิ่ม</button>
                </form>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>ชื่อสิทธิ์</th>
                            <th>จัดการ</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows}
                    </tbody>
                </table>
            </div>
        `);
    });
});

app.post('/add', (req, res) => {
    db.query('INSERT INTO roles (role_name) VALUES (?)', [req.body.role_name], () => res.redirect('/'));
});

app.get('/delete/:id', (req, res) => {
    db.query('DELETE FROM roles WHERE id = ?', [req.params.id], () => res.redirect('/'));
});

app.listen(3000, () => console.log('รันแล้วที่ http://localhost:3000'));