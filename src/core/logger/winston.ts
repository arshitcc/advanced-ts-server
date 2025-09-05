import winston from "winston";
import { DB_NAME, NODE_ENV } from "../../utils/env";
import DailyRotateFile from "winston-daily-rotate-file";

const { format } = winston;
const {
  combine,
  json,
  colorize,
  timestamp,
  printf,
  label,
  errors,
  prettyPrint,
} = format;

const ignorePrivate = format((info, opts) => {
  if (info.private) {
    return false;
  }
  return info;
});

const developmentFormat = combine(
  ignorePrivate(),
  label({ label: `${DB_NAME} - ${NODE_ENV?.toUpperCase()}` }),
  colorize({
    colors: {
      error: "red",
      warn: "yellow",
      info: "green",
      http: "magenta",
      verbose: "cyan",
      debug: "blue",
      silly: "gray",
      payments: "",
    },
    all: true,
  }),
  timestamp({ format: "YYYY-MM-DD HH:MM:SS" }),
  prettyPrint(),
  printf(({ level, message, timestamp, stack, ...meta }) => {
    const metaData = Object.keys(meta).length ? JSON.stringify(meta) : "";
    return `${timestamp} ${level} ${message} ${metaData} ${stack ?? ""}`;
  }),
);

const productionFormat = combine(
  ignorePrivate(),
  label({ label: `${DB_NAME} - ${NODE_ENV?.toUpperCase()}` }),
  timestamp(),
  errors({ stack: true }),
  json(),
);

winston.addColors({
  payments: "cyan",
  digio: "magenta",
});

const base = winston.config.npm.levels; // prev levels

const customLevels = { ...base, payments: 8, digio: 9 };

let transports = [];

if (NODE_ENV !== "production") {
  transports.push(new winston.transports.Console());
} else {
  transports.push(
    new DailyRotateFile({
      filename: "logs/error.log",
      level: "error",
    }),
  );
  transports.push(
    new DailyRotateFile({
      filename: "logs/info.log",
      level: "info",
    }),
  );
  transports.push(
    new DailyRotateFile({
      filename: "logs/http.log",
      level: "http",
    }),
  );
  transports.push(
    new DailyRotateFile({
      filename: "logs/payments.log",
      level: "payments",
    }),
  );
  transports.push(
    new DailyRotateFile({
      filename: "logs/digio.log",
      level: "digio",
    }),
  );
}

const logger = winston.createLogger({
  level: NODE_ENV === "production" ? "warn" : "debug",
  levels: customLevels,
  format: NODE_ENV === "development" ? developmentFormat : productionFormat,
  transports: transports,
});

export default logger;
