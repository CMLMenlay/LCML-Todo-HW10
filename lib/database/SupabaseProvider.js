const { createClient } = require("@supabase/supabase-js");
const DatabaseProvider = require("./DatabaseProvider");
const { mapTodoRowToModel } = require("./models/supabaseModels");

class SupabaseProvider extends DatabaseProvider {
	constructor() {
		super();
		this.providerKey = "supabase";
		this.providerLabel = "Supabase";
		this.supabase = null;
	}

	async connect() {
		const url = process.env.SUPABASE_URL;
		const key = process.env.SUPABASE_KEY;

		if (!url || !key) {
			throw new Error("Missing SUPABASE_URL or SUPABASE_KEY");
		}

		this.supabase = createClient(url, key);
		console.log("Connected to Supabase");
	}

	async getTodos() {
		const { data, error } = await this.supabase
			.from("todos")
			.select("*")
			.order("created_at", { ascending: false });

		if (error) throw error;
		return data.map(mapTodoRowToModel);
	}

	async createTodo(text) {
		const { error } = await this.supabase
			.from("todos")
			.insert([{ text, completed: false }]);

		if (error) throw error;
	}

	async updateTodo(id, completed) {
		const { error } = await this.supabase
			.from("todos")
			.update({ completed })
			.eq("id", id);

		if (error) throw error;
	}

	async deleteTodo(id) {
		const { error } = await this.supabase
			.from("todos")
			.delete()
			.eq("id", id);

		if (error) throw error;
	}
}

module.exports = SupabaseProvider;