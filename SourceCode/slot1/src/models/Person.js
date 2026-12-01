export class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    return `${this.name}, ${this.age} tuổi`;
  }
}
