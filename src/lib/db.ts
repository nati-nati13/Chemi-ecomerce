import mongoose from "mongoose";

declare global {
  // eslint-disable-next-line no-var
  var _mongoConn: Promise<typeof mongoose> | undefined;
}

async function getUri(): Promise<string> {
  if (process.env.MONGODB_URI) return process.env.MONGODB_URI;
  // local dev — spin in-memory mongod (downloads once ~70 MB)
  const { MongoMemoryServer } = await import("mongodb-memory-server");
  const server = await MongoMemoryServer.create();
  return server.getUri();
}

export async function connectDB(): Promise<typeof mongoose> {
  if (global._mongoConn) return global._mongoConn;
  global._mongoConn = getUri().then((uri) =>
    mongoose.connect(uri, { dbName: "atelier" }),
  );
  return global._mongoConn;
}
