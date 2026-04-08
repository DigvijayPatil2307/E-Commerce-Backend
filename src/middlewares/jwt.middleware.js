import jwt from "jsonwebtoken";
export default function jwtAuth(req, res, next) {
  const token = req.headers["authorization"];
  console.log("Token : ", token);
  if (!token) {
    return res.status(401).send("Unauthorized");
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRETE);
    req.userId = payload.userId; // set  , so that I can access in cart feature
    console.log("payload : ", payload);
    console.log("req.userId in middleware : ", req.userId);
  } catch (error) {
    return res.status(401).send("Unauthorized");
  }
  next();
}
