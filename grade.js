// Bild 1

const scores = [0, 50, 51, 91, 100];

for (const score of scores) {
  let grade;

  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else {
    grade = "F";
  }

  const status = score >= 51 ? "passed" : "not passed";

  let message;
  switch (grade) {
    case "A":
      message = "უმაღლესი შეფასება";
      break;
    case "B":
      message = "ძალიან კარგი";
      break;
    case "C":
      message = "კარგი";
      break;
    case "D":
      message = "დამაკმაყოფილებელი";
      break;
    case "E":
      message = "გამსვლელი მინიმუმი";
      break;
    default:
      message = "ჩაიჭრა";
      break;
  }

  console.log (`Skore: ${score} | Grade: ${grade} | Status: ${status} | ${message}`);
}
