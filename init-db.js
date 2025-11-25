const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/secure-coffee.db', (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Connected to the secure-coffee.db database.');
});

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        password TEXT NOT NULL
    )`, (err) => {
        if (err) {
            return console.error(err.message);
        }
        console.log('Users table created.');
        const insertUser = `INSERT INTO users (username, password) VALUES (?, ?)`;
        db.run(insertUser, ['admin', 'password123'], function(err) {
            if (err) {
                return console.log(err.message);
            }
            console.log(`A row has been inserted with rowid ${this.lastID}`);
        });
    });

    db.run(`CREATE TABLE IF NOT EXISTS comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        content TEXT NOT NULL
    )`, (err) => {
        if (err) {
            return console.error(err.message);
        }
        console.log('Comments table created.');
        
        // Close the database connection after all operations are done
        db.close((err) => {
            if (err) {
                console.error(err.message);
            }
            console.log('Close the database connection.');
        });
    });
});
