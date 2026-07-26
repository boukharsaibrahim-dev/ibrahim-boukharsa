export const projects = [
  {
    id: "smart-marketing-hub",
    featured: true,
    name: "Smart Marketing Hub",
    category: "Final Year Project - Mobile and Web Marketing Management Application",
    target: "Small and medium-sized businesses",
    status: "Academic project",
    cover: "Marketing platform",
    image: "assets/projects/smart-marketing-hub/cover.png",
    description: "Cross-platform mobile and web application designed to manage marketing services for small and medium-sized businesses.",
    details: "Smart Marketing Hub follows Clean Architecture principles and uses Provider for state management. It includes role-based access control for Administrator, Employee and Client profiles.",
    role: "Mobile and web application developer",
    architecture: "Clean Architecture with role-based access control and real-time Firebase services.",
    challenges: [
      "Managing multiple user roles across mobile and web interfaces.",
      "Keeping marketing service data synchronized in real time.",
      "Combining Firebase services with a maintainable application structure."
    ],
    solutions: [
      "Implemented role-based access for Administrator, Employee and Client profiles.",
      "Used Cloud Firestore for real-time synchronization.",
      "Organized the project around Clean Architecture principles."
    ],
    lessons: [
      "Clean Architecture improves long-term maintainability.",
      "Role-based products need clear access and navigation flows.",
      "Real-time data workflows require careful testing across user profiles."
    ],
    technologies: ["Flutter", "Firebase", "Provider", "GoRouter", "REST API", "Firebase Authentication", "Cloud Firestore", "Firebase Cloud Messaging", "Clean Architecture"],
    features: [
      "Secure account management with Firebase Authentication",
      "Real-time synchronization using Cloud Firestore",
      "Push notifications using Firebase Cloud Messaging",
      "Role-based access control",
      "Marketing service management",
      "Dashboard and reporting",
      "Analytical interfaces",
      "Responsive mobile and web interface",
      "Navigation using GoRouter",
      "REST API integration"
    ],
    github: {
      type: "public",
      url: "https://github.com/boukharsaibrahim-dev/smart-marketing-hub"
    },
    screenshots: []
  },
  {
    id: "moneymaster",
    featured: true,
    name: "MoneyMaster",
    category: "Mobile Financial Management Application",
    target: "Personal finance users",
    status: "Academic project",
    cover: "Finance app",
    image: "assets/projects/moneymaster/cover.png",
    description: "Mobile budget-management application designed to help users monitor expenses and manage personal finances.",
    details: "MoneyMaster uses a client-server architecture with REST API communication and a MySQL database. The user experience is optimized for Android and iOS.",
    role: "Mobile application developer",
    architecture: "Client-server architecture with REST API communication and MySQL data storage.",
    challenges: [
      "Designing clear budget and expense tracking workflows.",
      "Connecting the mobile interface to a REST API.",
      "Presenting financial information in a readable mobile experience."
    ],
    solutions: [
      "Built categorized budget and expense workflows.",
      "Used REST API communication with a MySQL backend.",
      "Added interactive data visualizations and real-time alerts."
    ],
    lessons: [
      "Financial apps need simple information hierarchy.",
      "Mobile data visualizations must be readable at small sizes.",
      "Client-server flows benefit from clear API boundaries."
    ],
    technologies: ["Flutter", "PHP", "MySQL", "REST API"],
    features: [
      "Budget tracking",
      "Interactive data visualizations",
      "Expense categorization",
      "Intelligent real-time alerts",
      "Client-server architecture",
      "REST API communication",
      "MySQL database",
      "User experience optimized for Android and iOS"
    ],
    github: {
      type: "private-preview",
      previewImage: "assets/projects/moneymaster/github-private-repository.png",
      note: "This repository is private. Source code access can be provided upon request."
    },
    screenshots: []
  }
];
