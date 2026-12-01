import { Person } from "./Person.js";
import { calculateAverage } from "../utils/statistics.js";

class Student extends Person {
  constructor(id, name, age, email, scores) {
    super(name, age);
    this.id = id;
    this.email = email;
    this.scores = [...scores];
  }

  calculateAverage() {
    return calculateAverage(this.scores);
  }

  displayInfo() {
    console.log(
      `Mã: ${this.id} | Họ tên: ${this.name} | Tuổi: ${this.age} | Email: ${this.email} | Điểm: ${this.scores.join(", ")} | Trung bình: ${this.calculateAverage()}`
    );
  }
}

export default Student;
