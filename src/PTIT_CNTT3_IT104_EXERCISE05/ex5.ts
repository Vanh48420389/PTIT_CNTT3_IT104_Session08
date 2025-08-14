function getEven<T extends number>(arr: T[]): T[] {
    return arr.filter((item) => item % 2 === 0);
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenArr = getEven(arr);
console.log(evenArr);