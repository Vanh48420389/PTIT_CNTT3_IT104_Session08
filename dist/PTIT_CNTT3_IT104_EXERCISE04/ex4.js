function genneric(obj1, obj2) {
    return Object.assign(Object.assign({}, obj1), obj2);
}
let obj1 = { name: "Nguyen Van A" };
let obj2 = { age: 20 };
let result = genneric(obj1, obj2);
console.log(result);
