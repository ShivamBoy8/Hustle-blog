const entries = [
  {
    id: 1,
    title: "Understanding Binary Search",
    tag: "DSA",
    date: "2026-05-06",
    content:
      "Today I learned how binary search works on sorted arrays. The key idea is dividing the search space into half repeatedly until the target element is found. Time complexity is O(log n). I also practiced lower bound and upper bound problems.",
  },

  {
    id: 2,
    title: "Navbar Mobile Menu Bug",
    tag: "Bug Fix",
    date: "2026-05-05",
    content:
      "Fixed an issue where the mobile navbar was not closing after clicking a menu item. The problem was caused by state not updating properly after route navigation in React Router.",
  },

  {
    id: 3,
    title: "System Design Basics",
    tag: "System Design",
    date: "2026-05-04",
    content:
      "Learned about load balancers, caching, and horizontal scaling. Also explored why databases become bottlenecks and how Redis helps improve performance in high traffic systems.",
  },

  {
    id: 4,
    title: "React useEffect Cleanup",
    tag: "Concept",
    date: "2026-05-03",
    content:
      "Studied how cleanup functions inside useEffect prevent memory leaks. Especially useful for event listeners, intervals, and API subscriptions.",
  },

  {
    id: 5,
    title: "Portfolio Website Progress",
    tag: "Project",
    date: "2026-05-02",
    content:
      "Completed the hero section and responsive navbar for my portfolio website. Added dark theme support and smooth scroll animations using Framer Motion.",
  },

  {
    id: 6,
    title: "Operating System Scheduling",
    tag: "Computer Subject",
    date: "2026-05-01",
    content:
      "Learned different CPU scheduling algorithms like FCFS, SJF, and Round Robin. Understood starvation and context switching concepts.",
  },
];

export default entries;
