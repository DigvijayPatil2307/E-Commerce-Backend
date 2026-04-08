import multer from "multer";

const storageConfig = multer.diskStorage({
  destination: function (req, file, callback) {
    callback(null, "./uploads");
  },
  filename: function (req, file, callback) {
    callback(null, Date.now() + "-" + file.originalname);
  },
});

export const fileUpload = multer({ storage: storageConfig });
