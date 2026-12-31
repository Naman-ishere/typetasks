// models.ts

// Every tasks need just three things -> id, title and status;

type TaskStatus = "todo" | "doing" | "done";

// Every task must follow this structure;
interface Task {
    id: number;
    title: string;
    status: TaskStatus;
}

let nextId: number = 1;

// Adding a new task;
function addNewUser(tasks: Task[]): Task[] {
    const newTask: Task = {"id": nextId++, "title": "", "status": "todo"}
    return [...tasks, newTask];
}

// Mark a task done by Id;
function completeTask(tasks: Task[], id: number): Task[] {
    return tasks.map((t) => (t.id === id ? {...t, status: "done"} : t));
} 

// Return only the tasks matching with the task status; 
function returnByStatus(tasks: Task[], status: TaskStatus): Task[] {
    return tasks.filter((t) => (t.status === status));
}