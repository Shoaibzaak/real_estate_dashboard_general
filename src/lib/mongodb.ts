import { MongoClient, type Collection, type Db, type Document } from "mongodb";

/**
 * MongoDB connection for live leads coming from the n8n WhatsApp agent.
 *
 * The connection string comes from the MONGODB_URI environment variable
 * (set it in Vercel → Project → Settings → Environment Variables).
 * If it is not set, every helper here returns null and the app keeps
 * running in demo mode — nothing breaks.
 */

let clientPromise: Promise<MongoClient> | null = null;

export function isDbConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI);
}

function dbNameFromUri(uri: string): string {
  try {
    const name = new URL(uri).pathname.replace(/^\//, "").trim();
    return name || "estatecrm";
  } catch {
    return "estatecrm";
  }
}

export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  if (!clientPromise) {
    clientPromise = new MongoClient(uri).connect();
  }
  const client = await clientPromise;
  return client.db(dbNameFromUri(uri));
}

export async function getLeadsCollection(): Promise<Collection<Document> | null> {
  const db = await getDb();
  if (!db) return null;
  return db.collection("leads");
}
