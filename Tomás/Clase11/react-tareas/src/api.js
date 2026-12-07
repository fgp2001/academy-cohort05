async function request(path, options = {}) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.status === 204 ? null : res.json();
}

export function getTasks(signal) {
  return request("/api/tasks.json", { signal });
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function maybeFail() {
  if (Math.random() < 0.2) throw new Error("Error simulado");
}

let nextId = 1000;

export async function createTask(draft) {
  await wait(800);
  maybeFail();
  return { ...draft, id: nextId++, completed: false };
}

export async function updateTask(id, changes) {
  await wait(800);
  // if (id === 2) {
  //   throw new Error("HTTP 500");
  // }
  maybeFail();
  return { id, ...changes };
}

export async function deleteTask(id) {
  await wait(800);
  maybeFail();
  return null;
}