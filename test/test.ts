// let num : number = 10;      // 콜론 뒤 타입 명시 가능

// num.push();

// function testing() {        // js와 다르게 함수에도 return 값에 대한 타입을 붙일 수 있다.
//     return 10;                       // == 타입이 return 타입과 다르다면 오류가 난다.
// }


// 상속
// class Parent {

// }
// class App extends Parent {

// }

// interface Person {      // js에선 사용할 수 없는 문법이라 컴파일해도 나오지 않음
//     name:string
//     age:number
// }

// let kim:Person


// 접근제한자
// 사용범위에 대해
class Parent{
    public one = 10;             // 외부접근
    protected two = 10;           // 외부접근X, 상속한 클래스까진 됌
    private three = 10;           // 외부접근X

    constructor() {
        this.one
        this.two
        this.three
    }
}

class Child extends Parent {
    // three는 접근X, two 접근가능
    constructor() {
        super();
        this.one
        this.two
    }
}
let p = new Parent();
p.one

class Car{

    age 

    constructor(age: number){
        this.age = age;
    }
}

// 매개변수로 받은 값을 멤버변수에 할당하는 과정을 접근제한자가 해준다.
// class Car{
//     constructor(public age: number){
//     }
// }

let car = new Car(10);
car.age


function Component(constructorFn: Function) {
    return constructorFn;
}

// @Component()
// class AppContent{

// }