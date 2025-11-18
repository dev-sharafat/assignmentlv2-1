
## What are some differences between interfaces and types in TypeScript?

### TypeScript এ interface আর type এর পার্থক্য: 

- Interface বারবার declare করলে merge হয় 
- type re-open করা যায় না
- interface  extends দিয়ে merge করা যায়
- type  & (intersection) দিয়ে merge করা যায়
- interface primitive/union define করতে পারে না 
- type primitive, union, tuple, function সব define করতে পারে 
- interface object/class structure
- type  complex, union, flexible টাইপ |

##  Provide an example of using union and intersection types in TypeScript.
Union মানে একাধিক টাইপের যেকোনো একটি হতে পারে। 
```typescript
type ID = string | number; 

let userId: ID; 

userId = 101;     // valid
userId = "A102";  // valid
// userId = true; //  invalid
```

Intersection মানে দুই বা তার বেশি টাইপকে একত্রে মিশিয়ে নতুন টাইপ তৈরি করা। 
```typescript
type Person = {
  name: string;
}; 

type Employee = {
  employeeId: number;
}; 

type Staff = Person & Employee; 

const staff: Staff = {
  name: "Rahim",
  employeeId: 1234,
};
```