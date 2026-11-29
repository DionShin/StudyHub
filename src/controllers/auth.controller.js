const connection = require('../db/pool.js');
const bcrypt = require('bcrypt');

async function signup(req, res) {
    const { nickname, email, password } = req.body;
    let hash = await bcrypt.hash(password, 10);
    connection.query('INSERT INTO users (nickname, email, password_hash) VALUES (?, ?, ?)',
        [nickname, email, hash], function(err, results, fields) {
            if (err) {
      console.error('데이터 삽입 실패: ' + err.stack);
      res.status(500).send('데이터 삽입 실패');
      return;
    }
    else {
      res.redirect('/');
    }
})
}


module.exports = {signup};