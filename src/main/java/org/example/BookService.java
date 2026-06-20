package org.example;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookService {

    @Autowired
    private BookRepository bookRepository;

    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }
    public Book addBook(Book book) {
        return bookRepository.save(book);
    }
    public Book getBookById(int id) {
        return bookRepository.findById(id).orElse(null);
    }
    public List<Book> getAvailableBooks() {
        return bookRepository.findByIsIssuedFalse();
    }
    public Book getBookByTitle(String title) {
        return bookRepository.findByBookName(title);
    }
    public String issueBook(int id) {

        Book book = bookRepository.findById(id).orElse(null);

        if (book == null) {
            return "Book not found";
        }

        if (book.isIssued()) {
            return "Book already issued";
        }

        book.setIssued(true);
        bookRepository.save(book);

        return "Book issued successfully";
    }

    public String returnBook(int id) {

        Book book = bookRepository.findById(id).orElse(null);

        if (book == null) {
            return "Book not found";
        }

        if (!book.isIssued()) {
            return "Book already available";
        }

        book.setIssued(false);
        bookRepository.save(book);

        return "Book returned successfully";
    }

    public String deleteBook(int id) {

        if (!bookRepository.existsById(id)) {
            return "Book not found";
        }

        bookRepository.deleteById(id);

        return "Book deleted successfully";
    }
    public long getTotalBooks() {
        return bookRepository.count();
    }

    public long getAvailableBooksCount() {
        return bookRepository.findByIsIssuedFalse().size();
    }

    public long getIssuedBooksCount() {
        return bookRepository.count() - bookRepository.findByIsIssuedFalse().size();
    }

}