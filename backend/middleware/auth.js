const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {

    const token = req.headers["authorization"];

    if (!token) {
      return res.status(401).json({
        error: "Acceso denegado"
      });
    }

    const tokenLimpio = token.replace("Bearer ", "");

    const verificado = jwt.verify(
      tokenLimpio,
      process.env.JWT_SECRET
    );

    req.user = verificado;

    next();

  } catch (error) {

    res.status(401).json({
      error: "Token inválido"
    });

  }
};