const MongoDBProvider = require("./MongoDBProvider");
const SupabaseProvider = require("./SupabaseProvider");

/**
 * Factory function to create and initialize the appropriate database provider
 */
async function createDatabaseProvider() {
	const rawProvider = (process.env.DB_TYPE || "mongodb").trim().toLowerCase();

	let provider;

	if (rawProvider === "mongodb" || rawProvider === "mongo") {
		provider = new MongoDBProvider();
	} else if (rawProvider === "supabase") {
		provider = new SupabaseProvider();
	} else {
		throw new Error(
			`Unknown database provider: "${rawProvider}". Expected "mongodb" or "supabase"`
		);
	}

	await provider.connect();
	return provider;
}

module.exports = createDatabaseProvider;