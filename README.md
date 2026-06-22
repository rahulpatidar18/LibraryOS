# 📚 LibraryOS - Library Management System

A full-stack Library Management System built using **Spring Boot, Hibernate (JPA), MySQL, HTML, CSS, JavaScript, and Bootstrap**.

## 🚀 Features

* Add New Books
* View All Books
* Search Books by ID
* Search Books by Title
* Issue Books
* Return Books
* Delete Books
* View Available Books
* Dashboard with Statistics

  * Total Books
  * Available Books
  * Issued Books
  * Collection Overview Chart

## 🛠️ Technologies Used

### Backend

* Java 21
* Spring Boot 3
* Spring Data JPA
* Hibernate
* MySQL

### Frontend

* HTML5
* CSS3
* JavaScript
* Bootstrap 5
* Bootstrap Icons

## 📂 Project Structure

```text
src
├── main
│   ├── java
│   │   └── org.example
│   │       ├── Book.java
│   │       ├── PrintedBook.java
│   │       ├── EBook.java
│   │       ├── BookRepository.java
│   │       ├── BookService.java
│   │       ├── BookController.java
│   │       └── LibraryApplication.java
│   │
│   └── resources
│       ├── application.properties
│       └── static
│           ├── index.html
│           ├── add-book.html
│           ├── view-books.html
│           ├── search-book.html
│           ├── available-books.html
│           ├── css
│           └── js
```

## ⚙️ Setup Instructions

### Clone Repository

```bash
git clone https://github.com/rahulpatidar18/LibraryOS.git
```

### Configure MySQL

Create a database:

```sql
CREATE DATABASE librarydb;
```

Update `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/librarydb
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Run Project

```bash
mvn spring-boot:run
```

Application will start at:

```text
http://localhost:8080
```

## 📸 Modules

* Dashboard
* Add Book
* View Books
* Search Book
* Available Books

## 🎯 Learning Outcomes

This project helped in understanding:

* Spring Boot Architecture
* REST APIs
* Hibernate/JPA
* CRUD Operations
* MySQL Database Integration
* Frontend & Backend Integration
* MVC Design Pattern

## 👨‍💻 Author

**Rahul Patidar**

* GitHub: https://github.com/rahulpatidar18
* LinkedIn: [www.linkedin.com/in/rahulpatidar1487](http://www.linkedin.com/in/rahulpatidar1487)
