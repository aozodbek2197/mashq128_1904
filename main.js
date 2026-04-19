// 1-mashq
class AsyncQueue {
  constructor() { this.queue = []; this.processing = false; }

  async add(task) {
    this.queue.push(task);
    if (!this.processing) this.process();
  }

  async process() {
    this.processing = true;
    while (this.queue.length) {
      await this.queue.shift()();
    }
    this.processing = false;
  }
}
// 2-mashq
class Singleton {
  constructor() {
    if (Singleton.instance) return Singleton.instance;
    Singleton.instance = this;
  }
}
