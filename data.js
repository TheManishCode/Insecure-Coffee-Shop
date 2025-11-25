const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/secure-coffee.db');

// Vulnerable function to get a user by username and password
function getVulnerableUser(username, password, callback) {
    const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
    db.get(query, (err, row) => {
        callback(err, row, query);
    });
}

// Secure function to get a user by username and password
function getSecureUser(username, password, callback) {
    const query = `SELECT * FROM users WHERE username = ? AND password = ?`;
    db.get(query, [username, password], (err, row) => {
        callback(err, row, query);
    });
}

// Function to add a new comment
function addComment(content, callback) {
    const query = `INSERT INTO comments (content) VALUES (?)`;
    db.run(query, [content], function(err) {
        callback(err, { id: this.lastID });
    });
}

// Function to get all comments
function getComments(callback) {
    const query = `SELECT * FROM comments ORDER BY id DESC`;
    db.all(query, (err, rows) => {
        callback(err, rows);
    });
}

module.exports = {
    getVulnerableUser,
    getSecureUser,
    addComment,
    getComments
};
