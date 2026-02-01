"use strict";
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
var Parent = /** @class */ (function () {
    function Parent() {
        this.one = 10; // 외부접근
        this.two = 10; // 외부접근X, 상속한 클래스까진 됌
        this.three = 10; // 외부접근X
    }
    return Parent;
}());
var Child = /** @class */ (function (_super) {
    __extends(Child, _super);
    function Child() {
        return _super.call(this) || this;
    }
    return Child;
}(Parent));
var p = new Parent();
//# sourceMappingURL=test.js.map