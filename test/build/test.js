// let num : number = 10;      // 콜론 뒤 타입 명시 가능
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
define(["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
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
    var Parent = /** @class */ (function () {
        function Parent() {
            this.one = 10; // 외부접근
            this.two = 10; // 외부접근X, 상속한 클래스까진 됌
            this.three = 10; // 외부접근X
            this.one;
            this.two;
            this.three;
        }
        return Parent;
    }());
    var Child = /** @class */ (function (_super) {
        __extends(Child, _super);
        // three는 접근X, two 접근가능
        function Child() {
            var _this = _super.call(this) || this;
            _this.one;
            _this.two;
            return _this;
        }
        return Child;
    }(Parent));
    var p = new Parent();
    p.one;
    var Car = /** @class */ (function () {
        function Car(age) {
            this.age = age;
        }
        return Car;
    }());
    // 매개변수로 받은 값을 멤버변수에 할당하는 과정을 접근제한자가 해준다.
    // class Car{
    //     constructor(public age: number){
    //     }
    // }
    var car = new Car(10);
    car.age;
    function Component(constructorFn) {
        return constructorFn;
    }
});
// @Component()
// class AppContent{
// }
