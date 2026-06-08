export interface Task {
  id: number;
  text: string;
  description: string;
  completed: boolean;
}

export function loadTasks(): Task[] {
  const storedTasks = localStorage.getItem("tasks");

  if (!storedTasks) {
    return [];
  }

  const parsedTasks = JSON.parse(storedTasks);

  return parsedTasks.map((task: Partial<Task>) => ({
    id: task.id ?? Date.now(),
    text: task.text ?? "",
    description: task.description ?? "",
    completed: task.completed ?? false,
  }));
}

export function saveTasks(tasks: Task[]) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}