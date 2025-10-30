// ** p27 **
//let c: {
//  firstName: string;
//  lastName: string;
//} = {
//  firstName: 'John',
//  lastName: 'barrowman',
//};

//class Person {
//  constructor(
//    public firstName: string,
//    public lastName: string,
//    public fullName: string
//  ) {}
//}

//c = new Person('matt', 'smith'); fllNameがなければ代入できる

// ** p28 **
//let a: {
//  b: number;
//  c?: string;
//  [key: number]: boolean;
//};
//a = { b: 1 };
//a = { b: 2, c: 'hello' };
//a = { b: 3, 10: true };
//a = { b: 4, c: 'hoge', 42: true };
//a = { b: 5, c: 'fuga', 24: false, 42: true };

// ** p30 **
//let user: {
//  readonly firstName: string;
//} = {
//  firstName: 'abby',
//};
//user.firstName = 'abby with an e'; // エラー

// ** p33 **
//type Cat = { name: string; purrs: boolean };
//type Dog = { name: string; barks: boolean; wags: boolean };
//type CatOrDog = Cat | Dog;
//type CatAndDog = Cat & Dog;

//let a: CatOrDog = {
//  name: 'Domino',
//  purrs: true,
//};
//let b: CatOrDog = {
//  name: 'Domino',
//  barks: true,
//  wags: true,
//};

//let c: CatAndDog = {
//  name: 'Domino',
//  purrs: true,
//  barks: true,
//  wags: true,
//};

//let d: CatAndDog = {
//  name: 'Domino',
//  purrs: true,
//  barks: true,
//  wags: true,
//};

//function trueOrNull(isTrue: boolean) {
//  if (isTrue) {
//    return 'true';
//  } else {
//    return null;
//  }
//}

//type Returns = string | null;

// ** 37 **
//let a: [number] = [1];
//let b: [string, string, number] = ['malloc', 'free', 42];
////b = ['tuple', 'dict', 'ii', 24, 42];
//let trainFars: [number, number?][] = [[3.14], [2.71, 0.12], [10.5]];
//let friends: [string, ...string[]] = ['hoge'];
//function joinString(...args: [string, ...string[]]) {
//  return args.join(',');
//}

// ** 38 **
//let as: readonly number[] = [1, 2, 3];
//let bs: readonly number[] = as.concat(4); // 非破壊的なメソッド
//as[4] = 5;
//as.push(6);

//type A = readonly string[];
//type B = ReadonlyArray<string>;
//type C = Readonly<string[]>;

//type D = readonly [number, string];
//type E = Readonly<[number, string]>;

// ** 41 **
const enum Lang {
  English,
  Spanish,
  Russian,
}

//let a = Lang.English;
