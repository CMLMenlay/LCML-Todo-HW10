/**
 * Base DatabaseProvider class - defines the interface all providers must implement
 */
class DatabaseProvider {
	constructor() {
		this.providerKey = null;
		this.providerLabel = null;
	}

	async connect() {
		throw new Error("connect must be implemented");
	}

	async getTodos() {
		throw new Error("getTodos must be implemented");
	}

	async createTodo(text) {
		throw new Error("createTodo must be implemented");
	}

	async updateTodo(id, completed) {
		throw new Error("updateTodo must be implemented");
	}

	async deleteTodo(id) {
		throw new Error("deleteTodo must be implemented");
	}
}

module.exports = DatabaseProvider;