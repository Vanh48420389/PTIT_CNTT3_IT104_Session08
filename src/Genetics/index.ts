// Môyj số kiểu gểnic hay dùng 
// 1. Mang
let numbers: number[] = [1,2,3,4]
let students: Array<string> = ['A', 'B', 'C', 'D']

// 2.Record
const user: Record<string, number|string> = {
    name : "cas",
    id : 1
}
// 3. Partial kieu tuy chon 
interface User {
    name : string,
    age : number
    address : string
}

const std1 : Partial<User> = {
    name : "vanh",
    age : 18,
    address : "Ha Noi"
    
}

// 4. Readonly Chi doc , hien thi khong dc cap nhat du lieu

interface Score{
    math: number,
    english: number
}

const score : Readonly<Score> = {
    math : 9,
    english : 9
}

// 5. Pick  chon 

interface User2{
    name : string,
    age : number,
    address : string,
    email : string
}

const pick : Pick<User2, "name" | "age" | "address"> = {
    name : "vanh",
    age : 18,
    address : "Ha Noi"
    
}

// 6. Omit  Loai bo

interface User3{
    name : string,
    age : number,
    address : string,
    email : string
}

let omit : Omit<User3, "address"> = {
    name : "vanh",
    email : "vanh@gmail.com",
    age : 18,
    
}


