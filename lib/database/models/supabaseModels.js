function mapTodoRowToModel(row) {
	return {
		id: String(row.id),
		text: row.text,
		completed: row.completed,
		createdAt: row.created_at
	};
}

module.exports = { mapTodoRowToModel };