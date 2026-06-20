package org.example;

import jakarta.persistence.Entity;

@Entity
public class PrintedBook extends Book {
    public PrintedBook() {
    }
    public PrintedBook(int bookId, String bookName, String Author) {
        super(bookId, bookName, Author);
    }

    @Override
    public void displayBookType() {
        System.out.println("Type : Printed Book");
    }
}
