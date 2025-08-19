function totalFine(fare) {
  // if (!Number.isInteger(fare) || fare <= 0) return "Invalid";
  if (typeof fare !== "number" || fare <= 0) return "Invalid";

  const calc = fare + fare * 0.2 + 30;
  return calc;
}


function onlyCharacter(str) {
  if (typeof str === "object" || typeof str === "boolean") return "Invalid";

  // return str.replace(/\s+/g, "").toUpperCase();
  return str.split(" ").join("").toUpperCase();
}


function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }

  const team1 = player1.foul + player1.cardY + player1.cardR;
  const team2 = player2.foul + player2.cardY + player2.cardR;

  return team1 === team2 ? "Tie" : team1 < team2 ? player1.name : player2.name;
}


function isSame(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) return "Invalid";

  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }

  return true;
}


function resultReport(marks) {
  if (!Array.isArray(marks)) return "Invalid";

  if (marks.length === 0) return "{FinalScore:0, Pass:0, Fail: 0}";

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
