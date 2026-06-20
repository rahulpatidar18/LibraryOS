package org.example;

import jakarta.persistence.Entity;

@Entity
public class EBook extends Book {
    public EBook() {
    }
    public EBook(int bookId, String bookName, String Author) {
        super(bookId, bookName, Author);
    }

    @Override
    public void displayBookType() {
        System.out.println("Type : E-Book");
    }
}
