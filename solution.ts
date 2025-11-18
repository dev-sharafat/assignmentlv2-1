const formatValue = (param: string | number | boolean): string | number | boolean => {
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

}


const getLength = (param: string | unknown[]): number | string => {
    if (Array.isArray(param)) {
        return param.length;
    }
    if (typeof param === 'string') {
        return param.length;
    }
    return "You didn't pass in a string or an array.";
}


class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}


type Item = {
    title: string;
    rating: 0 | 1 | 2 | 3 | 4 | 5;
};

const filterByRating = (items: Item[]): Item[] => {
    return items.filter(item => item.rating >= 4);
};



type TUser = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

const filterActiveUsers = (param: TUser[]): TUser[] => {
    return param.filter(user => user.isActive);
}



interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

const printBookDetails = (param: Book): void => {
    console.log(`Title: ${param.title}, Author: ${param.author}, Published: ${param.publishedYear}, Available: ${param.isAvailable ? 'Yes' : 'No'}`)
}





const getUniqueValues = (param1: number[], param2: number[]): number[] => {
    const uniqueArray = [...new Set([...param1, ...param2])];
    return uniqueArray;
}






type product = {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

const calculateTotalPrice = (products: product[]): number => {
    if (products.length === 0) return 0;

    return products
        .map(product => {
            const baseTotal = product.price * product.quantity;

            if (product.discount && product.discount > 0) {
                const discountAmount = (baseTotal * product.discount) / 100;
                return baseTotal - discountAmount;
            }

            return baseTotal;
        })
        .reduce((sum, curr) => sum + curr, 0);
};

const products = [
    { name: 'Pen', price: 10, quantity: 2 },
    { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
    { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];

