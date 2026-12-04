import { MongoClient, type Db } from "mongodb";

const globalForMongo = globalThis as unknown as { mongoClient?: Promise<MongoClient> };

/** Returns the shared database handle, or null when MONGODB_URI is not configured. */
export function getDb(): Promise<Db> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo.mongoClient) {
    const connecting = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect();
    // Do not cache a failed connection, so the next request can retry.
    connecting.catch(() => {
      globalForMongo.mongoClient = undefined;
    });
    globalForMongo.mongoClient = connecting;
  }
  return globalForMongo.mongoClient.then((client) => client.db(process.env.MONGODB_DB || "sparkbeta_leads"));
}
