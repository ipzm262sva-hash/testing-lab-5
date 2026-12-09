import winston from "winston";

const { combine, timestamp, json, colorize, printf } = winston.format;

const consoleFormat = combine(
  colorize({ all: true }),
  timestamp({ format: "HH:mm:ss" }),
  printf(({ timestamp, level, message, ...metadata }) => {
    const details = Object.keys(metadata).length ? ` ${JSON.stringify(metadata)}` : "";

    return `${timestamp} ${level}: ${message}${details}`;
  }),
);

const fileFormat = combine(timestamp(), json());

export const logger = winston.createLogger({
  level: "debug",

  transports: [new winston.transports.Console({ format: consoleFormat })],
});
