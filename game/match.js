export class Match {
  constructor(homeTeam, awayTeam) {
    this.homeTeam = homeTeam;
    this.awayTeam = awayTeam;
    this.homeScore = 0;
    this.awayScore = 0;
  }

  simulate() {
    // Championship Manager tarzı maç motoru
    const homeAdvantage = 1.1; // Ev sahibi avantajı
    const formFactor = Math.random() * 0.2 + 0.9; // Form faktörü (0.9-1.1 arası)
    
    // Takım güçlerini hesapla
    const homeStrength = (
      this.homeTeam.attack * 0.4 + 
      this.homeTeam.midfield * 0.35 + 
      this.homeTeam.defense * 0.25
    ) * homeAdvantage * formFactor;
    
    const awayStrength = (
      this.awayTeam.attack * 0.35 + 
      this.awayTeam.midfield * 0.35 + 
      this.awayTeam.defense * 0.3
    ) * formFactor;

    // Gol şanslarını hesapla
    const totalChances = 8 + Math.floor(Math.random() * 6); // 8-13 arası şans
    for (let i = 0; i < totalChances; i++) {
      const homeChance = Math.random() * homeStrength;
      const awayChance = Math.random() * awayStrength;
      
      if (homeChance > 75) this.homeScore++;
      if (awayChance > 75) this.awayScore++;
    }

    return {
      homeTeam: this.homeTeam.name,
      awayTeam: this.awayTeam.name,
      homeScore: this.homeScore,
      awayScore: this.awayScore
    };
  }
}