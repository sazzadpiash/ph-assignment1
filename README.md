# TypeScript Assignment

---

## 1. What are some differences between interfaces and types in TypeScript?

Interfaces এবং type এই দুটোই ডাটা এর আকৃতি নির্ধারণ করে

Interfaces প্রথমত ব্যবহার হয় অবজেক্ট এর আকৃতি গঠন করার জন্য

Interfaces, extend করা যায়

Developer রা এটি Public APIs বানানোর সময় বেশি ব্যবহার করে

### উদাহরণ:

```typescript
interface User {
  id: number;
  name: string;
}
```

### extend উদাহরণ:

```typescript
interface Admin extends User {
  role: string;
}
```

Type ব্যবহার করে আমরা Object, Premitive Data Type, Union, Intersection এবং Tuples বানাতে পারি

Type, Interfaces এর থেকে বেশি সুবিধা জনক ব্যবহারের দিক দিয়ে

### Comparison Table

| Feature                 | Interface  | Type           |
|-------------------------|------------|----------------|
| Object shape            | ✅ হ্যাঁ      | ✅ হ্যাঁ          |
| Union / Intersection    | ❌ না       | ✅ হ্যাঁ         |
| Declaration merging     | ✅ হ্যাঁ      | ❌ না          |
| Extend other types      | ✅ হ্যাঁ      | ✅ হ্যাঁ          |
| Best for public APIs    | ✅ হ্যাঁ      | ❌ না          |

---

## 2. What is the use of the keyof keyword in TypeScript? Provide an example.

keyof ব্যবহার করে আমরা Object Type থেকে এর key কে বের করে নিয়ে আসতে পারি Union of string literals এর মত করে |

### কেন কি অফ অনেক জনপ্রিয়?

- এটি টাইপসের প্রোপার্টি এক্সেস করতে সাহায্য করে
- লেখার সময় ভুল হওয়া থেকে বিরত রাখে
- জেনেরিক ডিউটি ফাংশনসে অনেক বেশি ব্যবহৃত হয়

### উদাহরণ:

```typescript
type User = {
  id: number;
  name: string;
  email: string;
};

type UserKeys = keyof User;

// "id" | "name" | "email"
```

### বাস্তব জীবনের ব্যবহৃত হয় এবং কিছু উদাহরণ:

```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

const user = {
  id: 1,
  name: "Sazzad",
  email: "test@email.com"
};

getProperty(user, "name"); // ✅ valid
getProperty(user, "age");  // ❌ error
```
