function onlyCharacter(str) {
  if (typeof str === "object" || typeof str === "boolean") return "Invalid";

  // return str.replace(/\s+/g, "").toUpperCase();
  return str.split(" ").join("").toUpperCase();

}

console.log(onlyCharacter(true));
