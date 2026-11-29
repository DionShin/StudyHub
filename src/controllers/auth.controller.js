const connection = require('../db/pool.js');
const bcrypt = require('bcrypt');
const passport = require('passport');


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

async function login(req, res, next) {
    passport.authenticate('local', (error, user, info) => {
          if (error) return res.status(500).json(error)
          if (!user) return res.status(401).json(info.message)
          req.logIn(user, (err) => {
            if (err) return next(err)
            res.redirect('/')
          })   
      })(req, res, next)
}

async function logout(req, res, next) {
    req.logout(function(err) {
        if (err) { return next(err); }
        res.redirect('/');
      });
    }


async function getCurrentUser(req,res) {
    if (!req.isAuthenticated()) {
        return res.redirect('/login');
    }
    res.render('mypage.ejs', { user: req.user });
}

module.exports = {signup, login, logout, getCurrentUser};