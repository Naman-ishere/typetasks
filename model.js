"use strict";
// models.ts
Object.defineProperty(exports, "__esModule", { value: true });
let nextId = 1;
// Adding a new task;
function addNewUser(tasks) {
    const newTask = { "id": nextId++, "title": "", "status": "todo" };
    return [...tasks, newTask];
}
// Mark a task done by Id;
function completeTask(tasks, id) {
    return tasks.map((t) => (t.id === id ? { ...t, status: "done" } : t));
}
// Return only the tasks matching with the task status; 
function returnByStatus(tasks, status) {
    return tasks.filter((t) => (t.status === status));
}
//# sourceMappingURL=model.js.map