function requireLogin(req, res, next) {
  if (!req.isAuthenticated()) {
    alert("로그인하세요")
    return res.redirect('/login');
  }

  next(); // 로그인 상태면 다음 처리로 이동
}

module.exports = { requireLogin };