export interface SubTask {
  id: number;
  name: string;
}

export interface TaskCategory {
  id: number;
  name: string;
  subTasks: SubTask[];
}

export interface Project {
  id: number;
  siteName: string;
  sizeSqft: number;
  amount: number;
  dimensions: string;
  startDate: string;
  engineer: string;
  supervisor: string;
  status: "Active" | "Completed";
  categories: TaskCategory[];
}


export const initialProjects: Project[] = [
  {
    id: 1,
    siteName: "Green Villa",
    sizeSqft: 2400,
    amount: 5500000,
    dimensions: "40x60",
    startDate: "2025-01-10",
    engineer: "Rahul",
    supervisor: "Mahesh",
    status: "Active",
    categories: [
      {
        id: 1,
        name: "Foundation",
        subTasks: [
          { id: 1, name: "Excavation" },
          { id: 2, name: "Footing" },
        ],
      },
      {
        id: 2,
        name: "Wiring",
        subTasks: [
          { id: 1, name: "Internal" },
          { id: 2, name: "External" },
        ],
      },
    ],
  },
];
