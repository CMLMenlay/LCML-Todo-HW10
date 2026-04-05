const path = require("path");
const express = require("express");
const { engine } = require("express-handlebars");
const dotenv = require("dotenv");
const createDatabaseProvider = require("./lib/database/createDatabaseProvider");

// Load environment variables
dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3000;

let dbProvider;

// Configure Handlebars
app.engine("handlebars", engine({ 
	defaultLayout: "main",
	layoutsDir: path.join(__dirname, "views/layouts")
}));
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// ROUTES

// Show all todos
app.get("/", async (req, res, next) => {
	try {
		const todos = await dbProvider.getTodos();
		res.render("home", {
			todos,
			hasTodos: todos.length > 0,
			activeProvider: dbProvider.providerLabel,
		});
	} catch (error) {
		next(error);
	}
});

// Create a new todo
app.post("/todo", async (req, res, next) => {
	try {
		const { text } = req.body;
		if (text && text.trim()) {
			await dbProvider.createTodo(text.trim());
		}
		res.redirect("/");
	} catch (error) {
		next(error);
	}
});

//. todo completion
app.post("/todo/:id/update", async (req, res, next) => {
	try {
		const { completed } = req.body;
		const isCompleted = completed === "on" || completed === "true";
		await dbProvider.updateTodo(req.params.id, isCompleted);
		res.redirect("/");
	} catch (error) {
		next(error);
	}
});

// Delete a todo
app.post("/todo/:id/delete", async (req, res, next) => {
	try {
		await dbProvider.deleteTodo(req.params.id);
		res.redirect("/");
	} catch (error) {
		next(error);
	}
});

// Error handling middleware
app.use((err, req, res, next) => {
	console.error(err);
	res.status(500).send("Something went wrong!");
});

async function startServer() {
	try {
		dbProvider = await createDatabaseProvider();
		console.log(`Connected to ${dbProvider.providerLabel} database provider`);

		app.listen(port, () => {
			console.log(`Todo app listening on http://localhost:${port}`);
		});
	} catch (error) {
		console.error("Failed to initialize database provider:", error);
		process.exit(1);
	}
}

startServer();