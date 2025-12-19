const formatValue = (
	value: number | string | boolean
): number | string | boolean | undefined => {
	if (typeof value === "string") {
		return value.toUpperCase();
	} else if (typeof value === "number") {
		return value * 10;
	} else if (typeof value === "boolean") {
		return !value;
	}
};

const getLength = (value: string | any[]): number | undefined => {
	if (typeof value === "string") {
		return value.length;
	} else if (Array.isArray(value)) {
		return value.length;
	}
};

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

type ArrayType = {
	title: string;
	rating: number;
};

const filterByRating = (arr: ArrayType[]): ArrayType[] => {
	return arr.filter((item) => item.rating >= 4);
};

type UserType = {
	id: number;
	name: string;
	email: string;
	isActive: boolean;
};

const filterActiveUsers = (userArray: UserType[]): UserType[] => {
	return userArray.filter((user) => user.isActive);
};

interface Book {
	title: string;
	author: string;
	publishedYear: number;
	isAvailable: boolean;
}

const printBookDetails = (book: Book): undefined => {
	console.log(
		`Title: ${book.title}, Author: ${book.author}, Published Year: ${
			book.publishedYear
		}, Available: ${book.isAvailable ? "Yes" : "No"}`
	);
};

function getUniqueValues(
	arr1: (string | number)[],
	arr2: (string | number)[]
): (string | number)[] {
	const result: (string | number)[] = [];

	for (let i = 0; i < arr1.length; i++) {
		const value = arr1[i];
		if (value === undefined) continue;

		let exists = false;

		for (let j = 0; j < result.length; j++) {
			if (value === result[j]) {
				exists = true;
				break;
			}
		}

		if (!exists) {
			result.push(value);
		}
	}

	for (let i = 0; i < arr2.length; i++) {
		const value = arr2[i];
		if (value === undefined) continue;

		let exists = false;

		for (let j = 0; j < result.length; j++) {
			if (value === result[j]) {
				exists = true;
				break;
			}
		}

		if (!exists) {
			result.push(value);
		}
	}

	return result;
}

type Product = {
	name: string;
	price: number;
	quantity: number;
	discount?: number;
};

const calculateTotalPrice = (product: Product[]): number => {
	if (product.length === 0) {
		return 0;
	}
	const result = product.reduce((total, item) => {
		const price = item.price ? item.price : 0;
		const quantity = item.quantity ? item.quantity : 0;
		const discount = item.discount ? item.discount : 0;
		const result = price * quantity * (1 - discount / 100);
		return total + result;
	}, 0);

	return result;
};