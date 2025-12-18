class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  size(): number {
    return this.items.length;
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }
}

class HanoiTower<T = number> {
  private first: Stack<T>;
  private second: Stack<T>;
  private third: Stack<T>;

  constructor(
    private firstName: string = "First",
    private secondName: string = "Second",
    private thirdName: string = "Third"
  ) {
    this.first = new Stack<T>();
    this.second = new Stack<T>();
    this.third = new Stack<T>();
  }

  addDisks(disks: T[]): void {
    for (const d of disks) this.first.push(d);
  }

  solve(): void {
    const n = this.first.size();
    this.move(
      n,
      this.first,
      this.second,  
      this.third,
      this.firstName,
      this.secondName,
      this.thirdName
    );
  }

  private move(
    n: number,
    from: Stack<T>,
    to: Stack<T>,
    aux: Stack<T>,
    fromName: string,
    toName: string,
    auxName: string
  ): void {
    if (n <= 0) return;

    this.move(n - 1, from, aux, to, fromName, auxName, toName);

    const disk = from.pop();
    if (disk === undefined) return;

    to.push(disk);
    console.log(`Переместить диск ${String(disk)} с ${fromName} на ${toName}`);

    this.move(n - 1, aux, to, from, auxName, toName, fromName);
  }
}
