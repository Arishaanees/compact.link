export interface Blog {
  id: number;
  title: string;
  author: string;
  category: string;
  date: string;
  description: string;
}

export const blogs: Blog[] = [
  {
    id: 1,
    title: "First Post",
    author: "Compact.Link",
    category: "General",
    date: "August 20, 2025",
    description:
      "We're live. Compact.link is here to make sharing shorter, cleaner, and smarter. No clutter, no noise—just fast, reliable links that work everywhere. This is our first step. Expect more tools, more customization, and more control over how you share...",
  },
];