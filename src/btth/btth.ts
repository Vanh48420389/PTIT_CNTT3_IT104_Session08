class Book {
    id : number
    title : string
    author : string
    year : number
    constructor(id : number, title : string, author : string, year : number) {
        this.id = id
        this.title = title
        this.author = author
        this.year = year
    }
    
}

class Library<T extends {id : number, title : string, author : string, year : number}>{
    books : T[] = []
    
    addBook(book : T) : void {
        this.books.push(book)
    }

    getBookById(id : number) : T | undefined {
        return this.books.find(book => book.id === id)
    }

    removeBook(id : number) : void {
        const index = this.books.findIndex(book => book.id === id)
        if (index !== -1) {
            let confirmDelete = confirm("Bạn có chắc chắn muốn xóa không?")
            if (confirmDelete) {
                this.books.splice(index, 1)
            }
        }else{
            console.log(`Không tìm thấy sách với ID ${id} này`)
        }
    }

    updateBook(id : number, newBook : T) : void {
        const index = this.books.findIndex(book => book.id === id)
        if (index !== -1) {
            this.books[index] = newBook
        }else{
            console.log(`Không tìm thấy sách với ID ${id} này`)
        }
    }

    listBooks() : void {
        console.log("Danh sách sách trong thư viện:")
        this.books.forEach(book => {
            console.log(`ID: ${book.id}, Tên sách: ${book.title}, Tác giả: ${book.author}, Năm xuất bản: ${book.year}`)
        })
    }

    findBookByTitleOrAuthor(searchBook : string) : T[] {
        return this.books.filter(book => book.title.toLowerCase().includes(searchBook.toLowerCase()) || book.author.toLowerCase().includes(searchBook.toLowerCase()))
    }

    getTotalBooks() : number {
        return this.books.length
    }

    findBookByYear(searchYear : number) : T[] {
        return this.books.filter(book => book.year === searchYear)
    }
}

let myLibrary = new Library()
myLibrary.addBook({id: 1, title: "Harry Potter", author: "J.K. Rowling", year: 2001})
myLibrary.addBook({id: 2, title: "The Lord of the Rings", author: "J.R.R. Tolkien", year: 1954})
myLibrary.addBook({id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960})

myLibrary.getBookById(1);
myLibrary.removeBook(2);
myLibrary.updateBook(1, {id: 1, title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", year: 1997})
myLibrary.listBooks();
console.log(`Tổng số sách trong thư viện: ${myLibrary.getTotalBooks()}`);
console.log(myLibrary.findBookByTitleOrAuthor("Harry Potter"));
console.log(myLibrary.findBookByTitleOrAuthor("The Lord of the Rings"));
console.log(myLibrary.findBookByYear(2001));
console.log(`Tổng số sách trong thư viện: ${myLibrary.getTotalBooks()}`)