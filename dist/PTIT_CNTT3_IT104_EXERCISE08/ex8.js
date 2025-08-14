function partialUpdate(obj, update) {
    return Object.assign(Object.assign({}, obj), update);
}
console.log(partialUpdate({ name: 'Nguyen Van A', age: 20 }, { age: 21 }));
console.log(partialUpdate({ name: 'Nguyen Van A', age: 20 }, { name: 'Nguyen Van B' }));
