function requireLogin(req, res, next) {
  if (!req.isAuthenticated()) {
    return res.send(`
      <script>
        alert('로그인하세요');
        window.location.href = '/login';
      </script>
    `);
  }

  next(); // 로그인 상태면 다음 처리로 이동
}

module.exports = { requireLogin };