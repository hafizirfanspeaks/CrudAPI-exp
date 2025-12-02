import { Request, Response } from "express";
import { books, getNextId } from "../data/booksData";
import { Book } from "../models/book";

export const getBooks = (req: Request, res: Response) => {
  res.json(books);
};

export const getBook = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
};

export const createBook = (req: Request, res: Response) => {
  const { title, author } = req.body as Partial<Book>;
  if (!title || !author) return res.status(400).json({ message: "title and author required" });

  const newBook: Book = { id: getNextId(), title, author };
  books.push(newBook);
  res.status(201).json(newBook);
};

export const updateBook = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { title, author } = req.body as Partial<Book>;
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ message: "Book not found" });

  const updated = { ...books[index], ...(title && { title }), ...(author && { author }) };
  books[index] = updated;
  res.json(updated);
};

export const deleteBook = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ message: "Book not found" });

  const removed = books.splice(index, 1)[0];
  res.json({ message: "Book deleted", book: removed });
};
