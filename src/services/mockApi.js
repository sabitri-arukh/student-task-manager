const seed = [
  {
    id: "s1",
    title: "Finish React assignment",
    description: "Hooks + Context",
    category: "Study",
    completed: false,
    createdAt: Date.now() - 86400000,
  },
  {
    id: "s2",
    title: "Part-time work shift",
    description: "2–6 PM",
    category: "Work",
    completed: false,
    createdAt: Date.now() - 43200000,
  },
  {
    id: "s3",
    title: "Call mom",
    description: "Sunday evening",
    category: "Personal",
    completed: true,
    createdAt: Date.now() - 21600000,
  },
];

export function getTasks() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(seed), 300); // simulate latency
  });
}
