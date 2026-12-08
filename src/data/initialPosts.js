const initialPosts = [
  {
    id: 1,
    username: "john",
    name: "John Smith",
    avatar: "JS",
    content: "Hello everyone! Welcome to ConnectHub. 🚀",
    image: "",
    likes: ["mary"],
    comments: [
      {
        id: 101,
        username: "mary",
        text: "Welcome John! 👋",
      },
    ],
    time: "2 hours ago",
  },
  {
    id: 2,
    username: "sarah",
    name: "Sarah Johnson",
    avatar: "SJ",
    content:
      "Learning React is amazing! Building projects helps us become better developers. 💻",
    image: "",
    likes: ["john", "alex"],
    comments: [],
    time: "4 hours ago",
  },
  {
    id: 3,
    username: "alex",
    name: "Alex Brown",
    avatar: "AB",
    content:
      "Today is a great day to learn something new. Never stop improving yourself! 🎯",
    image: "",
    likes: [],
    comments: [],
    time: "Yesterday",
  },
];

export default initialPosts;