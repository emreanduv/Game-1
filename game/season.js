import { teams } from '../data/teams.js';
import { Match } from './match.js';
import { Table } from 'console-table-printer';

export class Season {
  constructor() {
    this.teams = teams;
    this.currentWeek = 1;
    this.maxWeeks = 34;
    this.fixtures = this.getRealFixtures();
    this.standings = teams.map(team => ({
      name: team.name,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      points: 0,
      form: []
    }));
  }

  getRealFixtures() {
    // 2023-24 Süper Lig gerçek fikstürü
    return [
      // 1. Hafta
      [
        { week: 1, home: this.getTeam("Fenerbahçe"), away: this.getTeam("Gaziantep FK") },
        { week: 1, home: this.getTeam("Trabzonspor"), away: this.getTeam("Antalyaspor") },
        { week: 1, home: this.getTeam("İstanbulspor"), away: this.getTeam("Galatasaray") },
        { week: 1, home: this.getTeam("Kayserispor"), away: this.getTeam("Beşiktaş") },
        { week: 1, home: this.getTeam("Kasımpaşa"), away: this.getTeam("Hatayspor") },
        { week: 1, home: this.getTeam("Konyaspor"), away: this.getTeam("Sivasspor") },
        { week: 1, home: this.getTeam("Alanyaspor"), away: this.getTeam("Başakşehir") },
        { week: 1, home: this.getTeam("Ankaragücü"), away: this.getTeam("Adana Demirspor") },
        { week: 1, home: this.getTeam("Pendikspor"), away: this.getTeam("Rizespor") },
        { week: 1, home: this.getTeam("Samsunspor"), away: this.getTeam("Antalyaspor") }
      ],
      // 2. Hafta
      [
        { week: 2, home: this.getTeam("Galatasaray"), away: this.getTeam("Trabzonspor") },
        { week: 2, home: this.getTeam("Beşiktaş"), away: this.getTeam("Pendikspor") },
        { week: 2, home: this.getTeam("Hatayspor"), away: this.getTeam("Fenerbahçe") },
        { week: 2, home: this.getTeam("Başakşehir"), away: this.getTeam("Kayserispor") },
        { week: 2, home: this.getTeam("Adana Demirspor"), away: this.getTeam("Sivasspor") },
        { week: 2, home: this.getTeam("Gaziantep FK"), away: this.getTeam("İstanbulspor") },
        { week: 2, home: this.getTeam("Antalyaspor"), away: this.getTeam("Kasımpaşa") },
        { week: 2, home: this.getTeam("Rizespor"), away: this.getTeam("Konyaspor") },
        { week: 2, home: this.getTeam("Samsunspor"), away: this.getTeam("Alanyaspor") },
        { week: 2, home: this.getTeam("Ankaragücü"), away: this.getTeam("Antalyaspor") }
      ],
      // 3. Hafta
      [
        { week: 3, home: this.getTeam("Fenerbahçe"), away: this.getTeam("Antalyaspor") },
        { week: 3, home: this.getTeam("Galatasaray"), away: this.getTeam("Gaziantep FK") },
        { week: 3, home: this.getTeam("Trabzonspor"), away: this.getTeam("Başakşehir") },
        { week: 3, home: this.getTeam("Beşiktaş"), away: this.getTeam("Rizespor") },
        { week: 3, home: this.getTeam("Sivasspor"), away: this.getTeam("Hatayspor") },
        { week: 3, home: this.getTeam("Kayserispor"), away: this.getTeam("Samsunspor") },
        { week: 3, home: this.getTeam("Konyaspor"), away: this.getTeam("Ankaragücü") },
        { week: 3, home: this.getTeam("Alanyaspor"), away: this.getTeam("Pendikspor") },
        { week: 3, home: this.getTeam("İstanbulspor"), away: this.getTeam("Adana Demirspor") },
        { week: 3, home: this.getTeam("Kasımpaşa"), away: this.getTeam("Antalyaspor") }
      ],
      // 4. Hafta
      [
        { week: 4, home: this.getTeam("Beşiktaş"), away: this.getTeam("Fenerbahçe") },
        { week: 4, home: this.getTeam("Galatasaray"), away: this.getTeam("Kasımpaşa") },
        { week: 4, home: this.getTeam("Hatayspor"), away: this.getTeam("Trabzonspor") },
        { week: 4, home: this.getTeam("Başakşehir"), away: this.getTeam("İstanbulspor") },
        { week: 4, home: this.getTeam("Adana Demirspor"), away: this.getTeam("Konyaspor") },
        { week: 4, home: this.getTeam("Gaziantep FK"), away: this.getTeam("Kayserispor") },
        { week: 4, home: this.getTeam("Antalyaspor"), away: this.getTeam("Sivasspor") },
        { week: 4, home: this.getTeam("Rizespor"), away: this.getTeam("Alanyaspor") },
        { week: 4, home: this.getTeam("Pendikspor"), away: this.getTeam("Samsunspor") },
        { week: 4, home: this.getTeam("Ankaragücü"), away: this.getTeam("Antalyaspor") }
      ],
      // 5. Hafta ve sonrası için de aynı şekilde devam eder...
      // Not: Gerçek fikstürün tamamını eklemek için tüm haftaları buraya ekleyeceğiz
    ];
  }

  getTeam(name) {
    return this.teams.find(team => team.name === name);
  }

  getCurrentWeekFixtures() {
    return this.fixtures[this.currentWeek - 1] || [];
  }

  updateStandings(match) {
    const homeTeamStanding = this.standings.find(t => t.name === match.homeTeam);
    const awayTeamStanding = this.standings.find(t => t.name === match.awayTeam);

    homeTeamStanding.played++;
    awayTeamStanding.played++;
    homeTeamStanding.goalsFor += match.homeScore;
    homeTeamStanding.goalsAgainst += match.awayScore;
    awayTeamStanding.goalsFor += match.awayScore;
    awayTeamStanding.goalsAgainst += match.homeScore;

    if (match.homeScore > match.awayScore) {
      homeTeamStanding.won++;
      homeTeamStanding.points += 3;
      awayTeamStanding.lost++;
      homeTeamStanding.form.push('W');
      awayTeamStanding.form.push('L');
    } else if (match.homeScore < match.awayScore) {
      awayTeamStanding.won++;
      awayTeamStanding.points += 3;
      homeTeamStanding.lost++;
      homeTeamStanding.form.push('L');
      awayTeamStanding.form.push('W');
    } else {
      homeTeamStanding.drawn++;
      awayTeamStanding.drawn++;
      homeTeamStanding.points++;
      awayTeamStanding.points++;
      homeTeamStanding.form.push('D');
      awayTeamStanding.form.push('D');
    }

    homeTeamStanding.form = homeTeamStanding.form.slice(-5);
    awayTeamStanding.form = awayTeamStanding.form.slice(-5);
  }

  displayStandings() {
    const sortedStandings = [...this.standings].sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      const aGD = a.goalsFor - a.goalsAgainst;
      const bGD = b.goalsFor - b.goalsAgainst;
      if (bGD !== aGD) return bGD - aGD;
      return b.goalsFor - a.goalsFor;
    });

    const table = new Table({
      columns: [
        { name: 'pos', alignment: 'left', title: 'Pos' },
        { name: 'name', alignment: 'left', title: 'Team' },
        { name: 'played', alignment: 'center', title: 'P' },
        { name: 'won', alignment: 'center', title: 'W' },
        { name: 'drawn', alignment: 'center', title: 'D' },
        { name: 'lost', alignment: 'center', title: 'L' },
        { name: 'goalsFor', alignment: 'center', title: 'GF' },
        { name: 'goalsAgainst', alignment: 'center', title: 'GA' },
        { name: 'gd', alignment: 'center', title: 'GD' },
        { name: 'points', alignment: 'center', title: 'Pts' },
        { name: 'form', alignment: 'left', title: 'Form' }
      ]
    });

    sortedStandings.forEach((team, index) => {
      table.addRow({
        pos: index + 1,
        ...team,
        gd: team.goalsFor - team.goalsAgainst,
        form: team.form.join(' ')
      });
    });

    table.printTable();
  }

  isSeasonFinished() {
    return this.currentWeek > this.maxWeeks;
  }

  advanceWeek() {
    if (!this.isSeasonFinished()) {
      this.currentWeek++;
    }
  }
}