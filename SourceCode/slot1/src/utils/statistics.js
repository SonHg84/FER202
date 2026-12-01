export const calculateTotal = (scores) =>
  scores.reduce((total, score) => total + score, 0);

export const calculateAverage = (scores) => {
  if (scores.length === 0) {
    return 0;
  }

  return Number((calculateTotal(scores) / scores.length).toFixed(2));
};

export const calculateClassAverage = (students) => {
  if (students.length === 0) {
    return 0;
  }

  const totalAverage = students.reduce(
    (total, student) => total + calculateAverage(student.scores),
    0
  );

  return Number((totalAverage / students.length).toFixed(2));
};

export const filterExcellentStudents = (students) =>
  students.filter((student) => calculateAverage(student.scores) >= 8);

export const getGrade = (average) => {
  if (average >= 8) {
    return "Giỏi";
  }
  if (average >= 6.5) {
    return "Khá";
  }
  if (average >= 5) {
    return "Trung bình";
  }
  return "Yếu";
};
