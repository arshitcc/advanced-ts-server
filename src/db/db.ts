import mongoose from "mongoose";
import {
  DB_USER,
  DB_PASSWORD,
  DB_HOST,
  DB_PORT,
  DB_NAME,
  DB_MIN_POOL_SIZE,
  DB_MAX_POOL_SIZE,
} from "../utils/env";

const options = {
  autoIndex: true,
  connectTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  minPoolSize: parseInt(DB_MIN_POOL_SIZE ?? "5"),
  maxPoolSize: parseInt(DB_MAX_POOL_SIZE ?? "10"),
};

export const DB_URL = `
    mongodb://${DB_USER}:${encodeURIComponent(DB_PASSWORD as string)}
    @${DB_HOST}
    :${DB_PORT}
    /${DB_NAME}
  `;

function setRunValidators() {
  return {
    runValidators: true,
  };
}

mongoose.plugin((schema: any) => {
  schema.pre("findOneAndUpdate", setRunValidators);
  schema.pre("updateMany", setRunValidators);
  schema.pre("updateOne", setRunValidators);
  schema.pre("update", setRunValidators);
});

// mongoose.set("strictQuery", true); // This is now the default behavior in Mongoose 7 and later

mongoose
  .connect(DB_URL, options)
  .then(() => {
    console.info(`Database Connected Successfully : ${DB_URL}`);
  })
  .catch((err) => {
    console.error(`Database Connection Error : ${err}`);
  });

mongoose.connection.on("connected", () => {
  console.debug(`Database Connection Opened at : ${DB_URL}`);
});

mongoose.connection.on("error", (error) => {
  console.error(`Database Connection Error : ${error}`);
});

mongoose.connection.on("disconnected", () => {
  console.info(`Databse Connection Closed for : ${DB_URL}`);
});

// If node process ends, close the mongoose connection

process.on("SIGINT", () => {
  mongoose.connection.close().finally(() => {
    console.info(`Database Connection Disconnected by App Termination`);
    process.exit(0);
  });
});

export const connection = mongoose.connection;
