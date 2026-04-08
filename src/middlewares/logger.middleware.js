import fs from "fs";
import winston from "winston";
const fsPromises = fs.promises;

// async function log(logData) {
//   try {
//     logData = `${new Date().toString()} - ${logData}\n`; // adding current time stamp to data
//     await fsPromises.appendFile("log.txt", logData); // just write the data to the log.txt file
//   } catch (err) {
//     console.log(err);
//   }
// }

// logging the data using the winston library
const logger = winston.createLogger({
  level: "info",
  format: winston.format.json(),
  defaultMeta: { service: "request-logging" },
  transports: [new winston.transports.File({ filename: "logs.txt" })],
});
async function loggerMiddlware(req, res, next) {
  // don't allow to print the signin data

  if (!req.url.includes("signin")) {
    // const logData = `${req.url} - ${JSON.stringify(req.body)}`;
    // await log(logData);
    logger.info(req.body);
  } else {
    // await log("Can't be printed , Sensitive data...!");
    logger.warn({ message: "can't be printed, sensitive data....!" });
  }
  next();
}

export default loggerMiddlware;
