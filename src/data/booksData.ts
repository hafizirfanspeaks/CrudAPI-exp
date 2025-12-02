import { Book } from "../models/book";

export let books: Book[] = [
  { id: 1, title: "Math Book", author: "John" },
  { id: 2, title: "Science Book", author: "Smith" },
  { id: 3, title: "English Grammar", author: "David Miller" },
  { id: 4, title: "Computer Basics", author: "Sarah Johnson" },
  { id: 5, title: "History of World", author: "Mark Wilson" },
  { id: 6, title: "Programming in JavaScript", author: "Chris Adams" },
  { id: 7, title: "Biology Essentials", author: "Emily Clark" },
  { id: 8, title: "Chemistry Guide", author: "Robert Brown" },
  { id: 9, title: "Physics Concepts", author: "Michael Davis" },
  { id: 10, title: "Urdu Literature", author: "Ahmed Raza" }
];


export const getNextId = (): number => {
  const max = books.reduce((acc, b) => Math.max(acc, b.id), 0);
  return max + 1;
};
