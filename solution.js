var formatValue = function (param) {
    if (typeof param === 'string') {
        return param.toUpperCase();
    }
    if (typeof param === 'number') {
        return param * 10;
    }
    if (typeof param === 'boolean') {
        return !param;
    }
    return "You didn't pass in a string, number, or boolean.";
};
console.log(formatValue('hello'));
console.log(formatValue(5));
console.log(formatValue(true));
// const getLength = (param: string | unknown[]): number | string => {
//     if (Array.isArray(param)) {
//         return param.length;
//     }
//     if (typeof param === 'string') {
//         return param.length;
//     }
//     return "You didn't pass in a string or an array.";
// }
// // console.log(getLength('typescript'));
// // console.log(getLength([10, 20, 30, 40]));
// class Person {
//     name: string;
//     age: number;
//     constructor(name: string, age: number) {
//         this.name = name;
//         this.age = age;
//     }
//     getDetails(): string {
//         return `Name: ${this.name}, Age: ${this.age}`;
//     }
// }
// // const person1 = new Person('John Doe', 30);
// // console.log(person1.getDetails());
// // const person2 = new Person('Alice', 25);
// // console.log(person2.getDetails());
// ;
// type Item = {
//     title: string;
//     rating: 0 | 1 | 2 | 3 | 4 | 5;
// };
// const filterByRating = (items: Item[]): Item[] => {
//     return items.filter(item => item.rating >= 4);
// };
// // const books: Item[] = [
// //     { title: 'Book A', rating: 4 },
// //     { title: 'Book B', rating: 2 },
// //     { title: 'Book C', rating: 5 }
// // ];
// // console.log(filterByRating(books));
// type TUser = {
//     id: number;
//     name: string;
//     email: string;
//     isActive: boolean;
// }
// const filterActiveUsers = (param: TUser[]): TUser[] => {
//     return param.filter(user => user.isActive);
// }
// // const users = [
// //   { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
// //   { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
// //   { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
// // ];
// // console.log(filterActiveUsers(users));
// interface Book {
//     title: string;
//     author: string;
//     publishedYear: number;
//     isAvailable: boolean;
// }
// const printBookDetails = (param: Book): void => {
//     console.log(`Title: ${param.title}, Author: ${param.author}, Published: ${param.publishedYear}, Available: ${param.isAvailable ? 'Yes' : 'No'}`)
// }
// // const myBook: Book = {
// //     title: 'The Great Gatsby',
// //     author: 'F. Scott Fitzgerald',
// //     publishedYear: 1925,
// //     isAvailable: true,
// // };
// // printBookDetails(myBook);
// const getUniqueValues = (param1: number[], param2: number[]): number[] => {
//     const uniqueArray = [...new Set([...param1, ...param2])];
//     return uniqueArray;
// }
// // const array1 = [1, 2, 3, 4, 5];
// // const array2 = [3, 4, 5, 6, 7];
// // console.log(getUniqueValues(array1, array2));
// type product = {
//     name: string;
//     price: number;
//     quantity: number;
//     discount?: number;
// }
// const calculateTotalPrice = (products: product[]): number => {
//     if (products.length === 0) return 0;
//     return products
//         .map(product => {
//             const baseTotal = product.price * product.quantity;
//             if (product.discount && product.discount > 0) {
//                 const discountAmount = (baseTotal * product.discount) / 100;
//                 return baseTotal - discountAmount;
//             }
//             return baseTotal;
//         })
//         .reduce((sum, curr) => sum + curr, 0);
// };
// const products = [
//     { name: 'Pen', price: 10, quantity: 2 },
//     { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
//     { name: 'Bag', price: 50, quantity: 1, discount: 20 },
// ];
// // console.log(calculateTotalPrice(products));
