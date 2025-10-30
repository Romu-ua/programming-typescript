// 1
// パラメータ

// 2
// argumentsオブジェクトは型安全ではない。
// レストパラメータ

// 3
type Reserve = {
  (from: Date, to: Date, destination: string): void;
  (from: Date, destination: string): void;
  (destination: string): void;
};

let reserv: Reserve = (
  fromOrDestination: Date | string,
  toOrDestination?: Date | string,
  destination?: string
) => {
  if (fromOrDestination instanceof Date) {
    if (toOrDestination instanceof Date) {
      console.log('宿泊旅行');
    } else {
      console.log('日帰り旅行');
    }
  } else {
    console.log('すぐに出発');
  }
};

reserv(new Date(), new Date(), '宿泊');
reserv(new Date(), '日帰り');
reserv('すぐに出発');

// 5
function is<T>(first: T, second: T): boolean {
  return first === second;
}
console.log(is('string', 'otherstring'));
console.log(is(true, false));
console.log(is(42, 42));
//console.log(is(10, 'foo'));
