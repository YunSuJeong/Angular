// 변수, class등 export
export let a = 10;

let b = 0;              // export하지 않으면 import 할 수 없다.

export class App{

}

// default 키워드 : 하나만 내보낼 수 있다. import할 때도 {} 없이 써야함
// export default text = 'test';

class Angular{
    name = "angular";
}

export default Angular;