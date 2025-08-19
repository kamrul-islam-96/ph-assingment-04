function bestTeam(player1, player2) {
  if (typeof player1 !== 'object' || typeof player2 !== 'object') {
    return "Invalid";
  }

  const team1 = player1.foul + player1.cardY + player1.cardR;
  const team2 = player2.foul + player2.cardY + player2.cardR;

  return team1 === team2 ? "Tie" : team1 < team2 ? player1.name : player2.name;
}

console.log(
  bestTeam(
  { name: "Germany", foul: 10, cardY: 1, cardR: 1 },"France"
  )
);
