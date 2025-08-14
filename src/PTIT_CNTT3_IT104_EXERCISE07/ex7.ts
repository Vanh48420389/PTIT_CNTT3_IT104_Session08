function flatten<T>(arr: T[][]): T[] {
    let result: T[] = [];
    for ( let i = 0; i < arr.length; i++ ) {
        result = result.concat(arr[i]);
    }
    return result;
}

let array = [[1, 2, 3], [4, 5], [6]];
console.log(flatten(array));
let friut = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];
console.log(flatten(friut));
