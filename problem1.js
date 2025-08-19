function totalFine(fare) {
  // if (!Number.isInteger(fare) || fare <= 0) return "Invalid";
  if (typeof fare !== "number" || fare <= 0) return "Invalid";

  const calc = fare + fare * 0.2 + 30;
  return calc;
}

console.log(totalFine("65"));
