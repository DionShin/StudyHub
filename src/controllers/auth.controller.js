const connection = require('../db/pool.js');
const bcrypt = require('bcrypt');
const passport = require('passport');


async function signup(req, res) {

    const { nickname, email, password } = req.body;

    //공백 검사

    // trim 전에 문자열인지 확인
    if(
        typeof nickname !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string'
    )
        {
        return res.status(400).send('입력값을 확인하세요.');
    }

    const cleanNickname = nickname.trim();
    const cleanEmail = email.trim();

    const nicknameLength = [...cleanNickname].length;

    //닉네임 길이 검사
    if(nicknameLength < 2 || nicknameLength > 30) {
        return res.status(400).send('닉네임은 2자 이상 30자 이하로 입력해주세요.');
    }

    //이메일 길이 및 형식 검사
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if ([...cleanEmail].length > 225 || !emailPattern.test(cleanEmail)) {
  return res.status(400).send('올바른 이메일을 입력하세요.');
}

    if (
    [...password].length < 8 ||
    Buffer.byteLength(password, 'utf8') > 72 ||
    password.trim().length === 0
    ) {
    return res.status(400).send(
        '비밀번호는 8자 이상, 72바이트 이하이며 공백만 사용할 수 없습니다.'
    );
    }

    let hash = await bcrypt.hash(password, 10);
    connection.query('INSERT INTO users (nickname, email, password_hash) VALUES (?, ?, ?)',
        [cleanNickname, cleanEmail, hash], function(err, results, fields) {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).send('이미 사용 중인 이메일입니다.');
                }
                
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