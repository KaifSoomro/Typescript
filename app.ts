// Basic types

// ========== Primitives and Reference ==========

// Reference: [], {}, () ----> Ye lag gaye means parent per changing hogi

// let a = 12; // ----> Primitive
// let b = [1,2,3,4,5]; // ----> Reference

// ========== Tuples ==========

// let arr:[string, number] = ["kaif", 12]; // -----> Tuples
// let array:[number, string, boolean] = [233, "kaif", true];

// =========== Enums ===========

// enum UserRoles {
//   ADMIN = "admin",
//   USER = "user",
//   SUPER_ADMIN = "super_admin",
// }

// const user:string = UserRoles.USER;

// console.log(user);

// ========= Type Inference =========

// let a = 12; -------> Automatic detects the type

// =========== Type Annotations =======

// let a: number = 12;

// =============== Interfaces ===========

// interface User {
//     name: string,
//     email: string,
//     password: string,
//     age: number,
//     gender?: string // optional with ?
// }

// function getObj(obj: User){

//   console.log(obj);

// }

// getObj({name: "kaif", email: "kaif@gmail.com", password: "123", age: 20});

//  =============== Extends ===================

// interface User {
//   name: string;
//   email: string;
//   password: string;
// }

// interface Admin extends User {
//   admin: boolean;
// }

// function showAdmin(admin: Admin) {
//   console.log(admin);
// }

// showAdmin({
//   name: "kaif",
//   email: "kaif@gmail.com",
//   password: "123",
//   admin: true,
// });

// ============= Type Aliases ============

// type value = number;

// let a: value;

// -----------------------

// type value = string | number | boolean;

// function abcd(obj: value){

// }

// =========== Intersection types ===========

// type User = {
//     name: string;
//     email: string;
// }

// type Admin = User & {
//     getDetails(user: string): void;
// }

// function abcd(obj: Admin) {
// }

// ================== Classes and Objects ==================

// class Car {
//     constructor(public _name: string){}

//     get name(){
//         return this._name;
//     }

//     set name(value: string){
//         this._name = value;
//     }
// }

// let c1 = new Car("hey");

// ================= Abstraction =============

// class Payment {
//     constructor(protected amount: number, private account: number) {}
// }

// class Jazzcash extends Payment {

// }

// =================== Functions =================

// function like(_user: string, userId: number, cb: (arg: string) => void) {
//   cb("Kaif");
// }

// like("kaif", 203924521, (arg: string) => {
//   console.log("Hello", arg);
// });

// ================= Optional and Default parameters =============

// function register(
//   username: string,
//   age: number,
//   gender: string = "Not to be Disclosed.",
// ) {
//   console.log(username, age, gender);
// }

// register("Kaif", 22, "male");
// register("Jobhiho", 18);

// =================== Rest Parameters ================

// ... rest

// function allFriends(...arr: string[]){
//     console.log(arr);
// }

// allFriends("Basit", "Shayan", "Ali", "Ahmed", "Afnan", "Murtaza");

// function showAll(...arr: any[]){
//     console.log(arr);
// }

// showAll("Orange", 200232, true);

// ================ Generics Function ==============

// function sum<T>(a: T, b: number) {
//   if (typeof a === "number" && typeof b === "number") {
//     console.log("Sum of", a, "and", b, "is: ", a + b);
//   } else {
//     console.log("First argument must be a number: ", a);
//   }
// }

// sum<string>("kaif", 20);

// ================== Generic Interfaces ==================

interface User<T> {
  name: string;
  age: number;
  _id: T;
}

function getUser(obj: User<number>) {
    obj._id.toExponential
}

getUser({ name: "kaif", age: 22, _id: 28374 });
