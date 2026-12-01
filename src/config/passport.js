const session = require('express-session')
const passport = require('passport')
const LocalStrategy = require('passport-local')
const bcrypt = require('bcrypt');
const connection = require('../db/pool.js');


passport.use(new LocalStrategy({ usernameField: 'email' },  (입력한아이디, 입력한비번, cb) => {
  connection.query('SELECT * FROM users WHERE email = ?', [입력한아이디], async function(err, results, fields) {
    if (err) {
      console.error('쿼리 실행 실패: ' + err.stack);
      return cb(err)
    }
    if (results.length === 0) {
      return cb(null, false, { message: '이메일 또는 비밀번호가 일치하지 않습니다.' });
    }

    const user = results[0];
    let isMatch;
    try {
      isMatch = await bcrypt.compare(입력한비번, user.password_hash);
    } catch (error) {
      return cb(error);
    }
    if (!isMatch) {
      return cb(null, false, { message: '이메일 또는 비밀번호가 일치하지 않습니다.' });
    }
    return cb(null, { id: user.id, nickname: user.nickname, email: user.email });
  })
}))


//로그인 성공 시 세션 생성후 유저에게 전달
passport.serializeUser((user, done) => {
  process.nextTick(() => {
    done(null, { id: user.id })
  })
})

//유저가 서버에 요청할때마다 쿠키 까보고 로그인 여부 판단
passport.deserializeUser((user, done) => {
  connection.query('SELECT id, nickname, email FROM users WHERE id = ?', [user.id], function(err, results, fields) {
    if (err) {
      console.error('쿼리 실행 실패: ' + err.stack);
      return done(err)
    }
  process.nextTick(() => {
    return done(null, results[0] || false)
  })
})
})

module.exports = passport;
