// const jwt = require("jsonwebtoken");

// module.exports = function (req, res, next) {
  
//   const token = req.headers.authorization;

//   if (!token) {
//     return res.status(401).json({ error: "Unauthorized" });
//   }

//   try {
//     const secret = process.env.JWT_SECRET || "default-secret-key";
//     const decoded = jwt.verify(token.replace("Bearer ", ""), secret);
//     req.user = decoded;
//   } catch (error) {
//     return res.status(401).json({ error: "Invalid token" });
//   }
// };


const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized - No token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const secret = process.env.JWT_SECRET || "default-secret-key";
    const decoded = jwt.verify(token, secret);

    req.user = decoded;
    next();     // calling the next here
  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
};
