localStorage.clear();

const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "alice@example.com",
    password: "123",
    taskCount: { active: 2, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        title: "Design Homepage",
        description: "Create wireframes and design for the homepage",
        date: "2025-09-15",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve alignment issue in navbar",
        date: "2025-09-12",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Client Meeting",
        description: "Discuss project updates with client",
        date: "2025-09-18",
        category: "Meetings",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 2,
    firstName: "Ishita",
    email: "bob@example.com",
    password: "123",
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 1 },
    tasks: [
      {
        title: "API Integration",
        description: "Integrate payment API with backend",
        date: "2025-09-14",
        category: "Backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Code Review",
        description: "Review pull requests from junior devs",
        date: "2025-09-13",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Database Backup",
        description: "Perform scheduled backup of production DB",
        date: "2025-09-10",
        category: "Database",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    firstName: "Kabir",
    email: "carol@example.com",
    password: "123",
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        title: "Prepare Presentation",
        description: "Slides for next sprint demo",
        date: "2025-09-16",
        category: "Management",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Update Docs",
        description: "Update API documentation",
        date: "2025-09-11",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 4,
    firstName: "Meera",
    email: "david@example.com",
    password: "123",
    taskCount: { active: 2, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        title: "Setup CI/CD",
        description: "Configure GitHub Actions for auto-deployment",
        date: "2025-09-09",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Optimize Queries",
        description: "Optimize SQL queries for reports",
        date: "2025-09-15",
        category: "Database",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Server Monitoring",
        description: "Set up monitoring alerts for CPU usage",
        date: "2025-09-17",
        category: "DevOps",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 5,
    firstName: "Rohan",
    email: "eve@example.com",
    password: "123",
    taskCount: { active: 2, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        title: "Write Unit Tests",
        description: "Increase code coverage to 90%",
        date: "2025-09-12",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Bug Fixing",
        description: "Fix reported UI issues in dashboard",
        date: "2025-09-13",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Team Training",
        description: "Conduct React.js training session",
        date: "2025-09-20",
        category: "Training",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  }
];


const admin = { id: 100, email: "admin@example.com", password: "123" };

export const setLocalStorage= ()=>{

    localStorage.setItem("employees", JSON.stringify(employees))
    localStorage.setItem("admin", JSON.stringify(admin))


}

export const getLocalStorage= ()=>{

    const employees = JSON.parse(localStorage.getItem("employees"));
    const admin = JSON.parse(localStorage.getItem("admin"));

    return{employees, admin};

    
    
}
