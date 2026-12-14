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

/**
 * Clean up the pasted connection string: remove surrounding quotes,
 * stray spaces/newlines, and restore the protocol if the paste lost it.
 */
function cleanUri(raw: string | undefined): string | null {
  if (!raw) return null;
  let uri = raw.trim().replace(/^["']+|["']+$/g, "").replace(/\s+/g, "");
  if (!uri) return null;
  if (!/^mongodb(\+srv)?:\/\//i.test(uri) && uri.includes("@")) {
    uri = `mongodb+srv://${uri}`;
  }
  // Percent-encode special characters inside the password portion
  // (a raw "#" or "/" in a pasted password breaks URI parsing).
  const schemeEnd = uri.indexOf("://");
  if (schemeEnd !== -1) {
    const rest = uri.slice(schemeEnd + 3);
    const at = rest.lastIndexOf("@");
    if (at > 0) {
      const userinfo = rest.slice(0, at);
      const colon = userinfo.indexOf(":");
      if (colon > 0) {
        const user = userinfo.slice(0, colon);
        const pass = userinfo
          .slice(colon + 1)
          .replace(/#/g, "%23")
          .replace(/\//g, "%2F")
          .replace(/\?/g, "%3F")
          .replace(/\[/g, "%5B")
          .replace(/\]/g, "%5D");
        uri = `${uri.slice(0, schemeEnd + 3)}${user}:${pass}${rest.slice(at)}`;
      }
    }
  }
  return uri;
}

export function isDbConfigured(): boolean {
  return Boolean(cleanUri(process.env.MONGODB_URI));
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
  const uri = cleanUri(process.env.MONGODB_URI);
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
