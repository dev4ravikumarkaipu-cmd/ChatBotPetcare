import path from "path";
import fs from 'fs';
import { fileURLToPath } from "url";
import winston from "winston";
import "winston-daily-rotate-file";
import DailyRotateFile from "winston-daily-rotate-file";



// Recreate __dirname for ESM
const __dirname = path.dirname(__filename);


const logDir=path.join(__dirname,'../logs');

// ✅ Create directory if it doesn't exist
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}
//custom log format
const logFormat=winston.format.printf(({timestamp,level,message,stack,...meta})=>{
    return `${timestamp} [${level.toUpperCase()}]: ${stack || message} ${
    Object.keys(meta).length ? JSON.stringify(meta) : ""
  }`;
})


//Daily rotate file transport
const dailyRotateFileTransport=new winston.transports.DailyRotateFile({

    dirname:logDir,
    filename:"app-%DATE%.log",
    datePattern:"YYYY-MM-DD",
    zippedArchive:true,
    maxSize:"20m",
    maxFiles:"14d",//keep logs for 14 days
    level:"info",
})

const logger=winston.createLogger({
    level:process.env.NODE_ENV==='production'?'info':'debug',
    format:winston.format.combine(
        winston.format.timestamp({format:"YYYY-MM-DD HH:mm:ss"}),
        winston.format.errors({stack:true}),
        winston.format.splat(),
        logFormat
    ),
    transports:[
        new winston.transports.Console({
            format:winston.format.combine(
                winston.format.colorize(),
                winston.format.simple()
            )
        }),
        dailyRotateFileTransport
    ]
})

export default logger;