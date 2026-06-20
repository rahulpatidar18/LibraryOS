package org.example;

import jakarta.persistence.*;

@Entity
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class Book {
    @Id
    private int bookId;

    private String bookName;

    private String author;

    private boolean isIssued;
    public Book(){

    }
    public Book(int bookId, String bookName, String author) {
        this.bookId = bookId;
        this.bookName = bookName;
        this.author = author;
        this.isIssued = false;
    }

    public int getBookId() {
        return bookId;
    }

    public void setBookId(int bookId) {
        this.bookId = bookId;
    }

    public String getBookName() {
        return bookName;
    }

    public void setBookName(String bookName) {
        this.bookName = bookName;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public boolean isIssued() {
        return isIssued;
    }

    public void setIssued(boolean issued) {
        isIssued = issued;
    }
    public  abstract  void displayBookType();
    public void displayBookInfo() {
        System.out.println("Book ID : " + bookId);
        System.out.println("Title : " + bookName);
        System.out.println("Author : " + author);
        System.out.println("Status : " + (isIssued ? "Issued" : "Available"));
    }
}
