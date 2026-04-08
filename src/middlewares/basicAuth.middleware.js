import UserModel from "../features/user/user.model.js";
export default function AuthProvider(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({success:false, message : "Invalid Crendentials..!"});
  }
  console.log("Auth headers : ", authHeader); //Auth headers :  Basic c2VsbGVyOjEyMw==
  const base64Data = authHeader.replace("Basic ", "");
  console.log("base64 : ", base64Data); // base64 : c2VsbGVyOjEyMw== (just removing the 'Basic' word)

  // now decode to the string format
  const originalData = Buffer.from(base64Data, "base64").toString("utf8");
  console.log("originalData : ", originalData); //originalData :  seller:123
  const userCred = originalData.split(":"); //['seller','123']

  // now check is that data is alredy present or not
  const user = UserModel.getAllUsers().find(
    (user) => user.email === userCred[0] && user.password === userCred[1],
  );

  if (!user) {
    return res.status(401).json({success:false, message : "Invalid Crendentials..!"});
  }
  req.user = user;
  next();
}
