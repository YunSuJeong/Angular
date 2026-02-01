import Angular, { a, App } from './a';      // 불러올 파일 import
import * as all from './a';                 // 파일 전체를 가져옴, 필요없는 부분까지 가져오는거라 용량상의 불리함이 있을 수 있다. 

console.log(a);

let app = App;
new Angular().name;

// commonjs amd 컴파일 비교

// es5_commonJS
// "use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
// var a_1 = require("./a"); // 불러올 파일 import
// console.log(a_1.a);

// es5_amd
// define(["require", "exports", "./a"], function (require, exports, a_1) {
//     "use strict";
//     Object.defineProperty(exports, "__esModule", { value: true });
//     console.log(a_1.a);
// });