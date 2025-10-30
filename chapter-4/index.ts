// ** p49 **
//function log(message: string, userId?: string) {
//  let time = new Date().toLocaleTimeString();
//  console.log(time, message, userId || 'Not signed in');
//}

//log('Page loaded');
//log('User signed in', 'da763be');

// p50
//function sum(numbers: number[]) {
//  return numbers.reduce((total, n) => total + n, 0);
//}

//console.log(sum([1, 2, 3]));

//function sum_rest(...numbers: number[]) {
//  return numbers.reduce((total, n) => total + n, 0);
//}

//console.log(sum_rest(1, 2, 3));

// ** p52 **
//const person: {
//  name: string;
//} = { name: 'A' };
//function greet(this: { name: string }, x: string) {
//  console.log(`Hello ${x}, I'm ${this.name}`);
//}

//greet.call(person, 'Bob');
//greet.apply(person, ['Carol']);

// ** p54 **
//function* createFibonacciGenerator() {
//  let a = 0;
//  let b = 1;
//  while (true) {
//    yield a;
//    [a, b] = [b, a + b];
//  }
//}
//let fibonacciGenerator = createFibonacciGenerator();
//console.log(fibonacciGenerator.next());
//console.log(fibonacciGenerator.next());
//console.log(fibonacciGenerator.next());
//console.log(fibonacciGenerator.next());
//console.log(fibonacciGenerator.next());

// ** p56 **
//let numbers = {
//  *[Symbol.iterator]() {
//    for (let n = 1; n <= 10; n++) {
//      yield n;
//    }
//  },
//};
//for (let a of numbers) {
//  console.log(a);
//}

// ** p60 **
//type Log = (message: string, userId?: string) => void;

//let log: Log = (message, userId = 'Not signed in') => {
//  let time = new Date().toISOString();
//  console.log(time, message, userId);
//};

//log('hello');

// ** p62 **
//type Reserve = {
//  (from: Date, to: Date, destination: string): void;
//  (from: Date, destination: string): void;
//};

// 文脈的型付はできない。
//let reserve: Reserve = (from, to, destinction) => {
//  console.log('宿泊旅行');
//};

// 呼び出しがわで明示的に型付
//let reserv: Reserve = (
//  from: Date,
//  toOrDestination: Date | string,
//  destination?: string
//) => {
//  if (toOrDestination instanceof Date && destination) {
//    console.log('宿泊旅行');
//  } else {
//    console.log('日帰り旅行');
//  }
//};

//reserv(new Date(), new Date(), 'hello');

// ** 70 **
//function filter(array, f) {
//  let result = [];
//  for (let i = 0; i < array.length; i++) {
//    if (f(array[i])) {
//      result.push(array[i]);
//    }
//  }
//  return result;
//}

//console.log(filter([1, 2, 3, 4, 5], (_) => _ < 3));

//type Filter = {
//  <T>(array: T[], f: (item: T) => boolean): T[];
//};

//let filter: Filter = (array, f) => {
//  const result = [] as typeof array;
//  for (const item of array) {
//    if (f(item)) {
//      result.push(item);
//    }
//  }
//  return result;
//};
//// Tはnumberにバインドされる
//console.log(filter([1, 2, 3, 4, 5], (_) => _ > 3));

//// Tはstringにバインドされる
//console.log(filter(['a', 'b'], (_) => _ == 'a'));

//// Tは{firstName: string}にバインドされる
//let name = [
//  { firstName: 'beth' },
//  { firstName: 'caitlyn' },
//  { firstName: 'xin' },
//];
//console.log(filter(name, (_) => _.firstName.startsWith('b')));

// ** p72 **
//type Filter1 = {
//  <T>(array: T[], item: T): T[];
//};

//type Filter2<T> = {
//  (array: T[], item: T): T[];
//};

//type Filter3 = <T>(array: T[], item: T) => T[];

//type Filter4<T> = (array: T[], item: T) => T[];

//function Filter5<T>(array: T[], item: T): T[] {
//  const result = [] as typeof array;
//  return result;
//}

// ** p76 **
//let promise = new Promise((resolve) => {
//  resolve(45);
//});
//let promise = new Promise<number>((resolve, reject) => {
//  resolve(45);
//});

//promise.then((result) => {
//  console.log(result * 4);
//});

//type MyEvent<T> = {
//  target: T;
//  type: string;
//};

//type TimedEvent<T> = {
//  event: MyEvent<T>;
//  target: T;
//  type: string;
//};

// ** p78 **
// 制限つきポリモーフィズム
// どんな方でもOKだと都合が悪い時がある
// 例えば、オブジェクトを受け取るがlengthプロパティを使いたい時
//function logLength<T>(value: T): void {
//  console.log(value.length); // Tにlengthは存在しない
//}

//function logLength<T extends { length: number }>(value: T): void {
//  console.log(value.length);
//}
//logLength('hello');
//logLength({ length: 10 });

type TreeNode = {
  value: string;
};
type LeafNode = TreeNode & {
  isLeaf: true;
};
type InnerNode = TreeNode & {
  children: [TreeNode] | [TreeNode, TreeNode];
};
let a: TreeNode = { value: 'a' };
let b: LeafNode = { value: 'b', isLeaf: true };
let c: InnerNode = { value: 'c', children: [b] };

function mapNode<T extends TreeNode>(node: T, f: (value: string) => string): T {
  return {
    ...node,
    value: f(node.value),
  };
}

let a1 = mapNode(a, (_) => _.toUpperCase());
let b1 = mapNode(b, (_) => _.toUpperCase());
let c1 = mapNode(c, (_) => _.toUpperCase());
