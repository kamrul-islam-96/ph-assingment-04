function resultReport(marks) {
  if (!Array.isArray(marks)) return "Invalid";

  if(marks.length === 0) return "{FinalScore:0 Pass:0 Fail:0}"

  const Length = marks.length;

  let pass = 0;
  let fail = 0;
  let total = 0;

  for (let mark of marks) {
    if (mark > 100) {
      console.log("Invalid Marks");
    } else if (mark >= 40) {
      pass++;
    } else {
      fail++;
    }

    total = total + mark;
  }

  return `{FinalScore:${Math.round(total / Length)}, Pass:${pass}, Fail:${fail}}`;
}

console.log(resultReport([99]));
