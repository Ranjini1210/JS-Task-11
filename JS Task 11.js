//1.
class abc{
  constructor (d1){
     this.data=d1;
     }
     sayHello(){
        console.log("Hello");
     }
 }
 let result = new abc(20);
 console.log(result.data);

 let result2 = new abc(30);
 console.log(result2.data);
 result.sayHello();

//2.
const p= {
    n1: "John",
    n2: "Alice",
    get Name() {
        return `${this.n1} ${this.n2}`;
    },
    set Name(name) {
        [this.n1, this.n2] = name.split(" ");
    }
};

console.log(p.Name);
p.Name = "Anu Radha";
console.log(p.Name);