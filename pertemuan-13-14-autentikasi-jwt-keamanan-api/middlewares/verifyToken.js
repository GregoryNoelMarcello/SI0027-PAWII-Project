// Mini Project - Pertemuan 13-14: Middleware Verifikasi Token
const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const authorization = req.headers.authorization;
  if (!authorization) {
    throw { status: 401, message: "Token tidak ditemukan" };
  }

  const token = authorization.split(" ")[1];
  if (!token) {
    throw { status: 401, message: "Token tidak ditemukan" };
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    throw { status: 401, message: "Token tidak valid/kedaluwarsa" };
  }
}

module.exports = verifyToken;
