package org.example;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class BookController {

    @Autowired
    private BookService bookService;

    @GetMapping("/books")
    public List<Book> getAllBooks() {
        return bookService.getAllBooks();
    }

    @PostMapping("/ebooks")
    public EBook addEBook(@RequestBody EBook ebook) {
        return (EBook) bookService.addBook(ebook);
    }

    @PostMapping("/printedbooks")
    public PrintedBook addPrintedBook(@RequestBody PrintedBook printedBook) {
        return (PrintedBook) bookService.addBook(printedBook);
    }

    @GetMapping("/books/{id}")
    public Book getBookById(@PathVariable int id) {
        return bookService.getBookById(id);
    }

    @GetMapping("/books/available")
    public List<Book> getAvailableBooks() {
        return bookService.getAvailableBooks();
    }

    @GetMapping("/books/title/{title}")
    public Book getBookByTitle(@PathVariable String title) {
        return bookService.getBookByTitle(title);
    }
    @PutMapping("/books/{id}/issue")
    public String issueBook(@PathVariable int id) {
        return bookService.issueBook(id);
    }
    @PutMapping("/books/{id}/return")
    public String returnBook(@PathVariable int id) {
        return bookService.returnBook(id);
    }

    @DeleteMapping("/books/{id}")
    public String deleteBook(@PathVariable int id) {
        return bookService.deleteBook(id);
    }

    @GetMapping("/books/count")
    public long getTotalBooks() {
        return bookService.getTotalBooks();
    }

    @GetMapping("/books/available/count")
    public long getAvailableBooksCount() {
        return bookService.getAvailableBooksCount();
    }

    @GetMapping("/books/issued/count")
    public long getIssuedBooksCount() {
        return bookService.getIssuedBooksCount();
    }
}