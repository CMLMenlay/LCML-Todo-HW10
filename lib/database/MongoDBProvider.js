const mongoose = require("mongoose");
const DatabaseProvider = require("./DatabaseProvider");
const Todo = require("./models/mongoModels");

class MongoDBProvider extends DatabaseProvider {
	constructor() {
		super();
		this.providerKey = "mongodb";
		this.providerLabel = "MongoDB Atlas";
	}

	async connect() {
		const uri = process.env.MONGO_URI;
		if (!uri) throw new Error("Missing MONGO_URI");

		await mongoose.connect(uri, { dbName: "todo_app" });
		console.log("Connected to MongoDB");
	}

	async getTodos() {
		const todos = await Todo.find({}).sort({ createdAt: -1 }).lean();
		return todos.map(todo => ({
			id: String(todo._id),
			text: todo.text,
			completed: todo.completed
		}));
	}

	async createTodo(text) {
		const todo = await Todo.create({ text, completed: false });
		return todo;
	}

	async updateTodo(id, completed) {
		if (mongoose.Types.ObjectId.isValid(id)) {
			await Todo.findByIdAndUpdate(id, { completed });
		}
	}

	async deleteTodo(id) {
		if (mongoose.Types.ObjectId.isValid(id)) {
			await Todo.findByIdAndDelete(id);
		}
	}
}

module.exports = MongoDBProvider;