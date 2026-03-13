export class PriorityQueue {
  constructor() {
    this.data = [];
  }

  leftChildIndex(i) {
    return 2 * i + 1;
  }

  rightChildIndex(i) {
    return 2 * i + 2;
  }

  parentIndex(i) {
    return Math.floor((i - 1) / 2);
  }

  size() {
    return this.data.length;
  }

  isEmpty() {
    return this.size() === 0;
  }

  swap(i, j) {
    [this.data[i], this.data[j]] = [this.data[j], this.data[i]];
  }

  bubbleUp(i) {


    while( i > 0 ) {
        const parent = this.parentIndex(i)
    }
  }

  bubleDown(i) {}

  enqueue(value, priority) {
    const node = { value, priority };

    this.data.push(node);
    this.bubbleUp(this.length - 1);
  }
}
