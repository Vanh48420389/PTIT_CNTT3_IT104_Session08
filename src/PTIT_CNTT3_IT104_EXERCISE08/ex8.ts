function partialUpdate<T>(obj: T , update: Partial<T> ) {
    return {...obj, ...update };
}

console.log(partialUpdate({ name: 'Nguyen Van A', age: 20 }, { age: 21 }));
console.log(partialUpdate({ name: 'Nguyen Van A', age: 20 }, { name: 'Nguyen Van B' }));