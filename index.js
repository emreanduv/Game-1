import inquirer from 'inquirer';
import chalk from 'chalk';
import figlet from 'figlet';
import { cases } from './data/cases.js';
import { Detective } from './game/detective.js';

class Game {
  constructor() {
    this.detective = new Detective();
  }

  async start() {
    console.clear();
    console.log(chalk.red(figlet.textSync('Sherlock Holmes', { font: 'Standard' })));
    console.log(chalk.gray('----------------------------------------'));
    console.log(chalk.yellow('221B Baker Street, Londra - 1887\n'));

    await this.mainMenu();
  }

  async mainMenu() {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'Ne yapmak istersiniz?',
        choices: [
          'Yeni Vaka Başlat',
          'Nasıl Oynanır',
          'Çıkış'
        ]
      }
    ]);

    switch (action) {
      case 'Yeni Vaka Başlat':
        await this.selectCase();
        break;
      case 'Nasıl Oynanır':
        await this.showTutorial();
        await this.mainMenu();
        break;
      case 'Çıkış':
        console.log(chalk.yellow('\nİyi günler, dedektif!'));
        return;
    }
  }

  async selectCase() {
    const { caseId } = await inquirer.prompt([
      {
        type: 'list',
        name: 'caseId',
        message: 'Hangi vakayı araştırmak istersiniz?',
        choices: cases.map(c => ({
          name: `${c.title} (${c.difficulty})`,
          value: c.id
        }))
      }
    ]);

    const selectedCase = cases.find(c => c.id === caseId);
    this.detective.startCase(selectedCase);
    await this.investigateCase(selectedCase);
  }

  async investigateCase(case_) {
    console.clear();
    console.log(chalk.bold(`\n${case_.title}`));
    console.log(chalk.gray(case_.description));
    console.log(chalk.gray('----------------------------------------\n'));

    while (true) {
      const { action } = await inquirer.prompt([
        {
          type: 'list',
          name: 'action',
          message: 'Ne yapmak istersiniz?',
          choices: [
            'İpuçlarını İncele',
            'Konumları Ziyaret Et',
            'Şüphelileri Sorgula',
            'Not Defterini Kontrol Et',
            'Vakayı Çöz',
            'Ana Menüye Dön'
          ]
        }
      ]);

      console.clear();

      switch (action) {
        case 'İpuçlarını İncele':
          await this.examineClues(case_);
          break;
        case 'Konumları Ziyaret Et':
          await this.visitLocations();
          break;
        case 'Şüphelileri Sorgula':
          await this.interrogateSuspects();
          break;
        case 'Not Defterini Kontrol Et':
          await this.checkNotebook();
          break;
        case 'Vakayı Çöz':
          if (await this.solveCrime(case_)) {
            return;
          }
          break;
        case 'Ana Menüye Dön':
          return;
      }
    }
  }

  async examineClues(case_) {
    console.log(chalk.bold('\nMevcut İpuçları:'));
    console.log(chalk.gray('----------------------------------------'));

    for (const clue of case_.clues) {
      console.log(`\n${chalk.yellow(clue.description)}`);
      
      const { option } = await inquirer.prompt([
        {
          type: 'list',
          name: 'option',
          message: 'Nasıl incelemek istersiniz?',
          choices: [
            ...clue.options.map(o => ({
              name: o.text,
              value: o
            })),
            { name: 'Geri Dön', value: null }
          ]
        }
      ]);

      if (option) {
        console.log(chalk.green(`\nBulgu: ${option.result}`));
        this.detective.addClue(clue.id, option.leads);
        this.detective.addToNotebook(option.result);
        await this.waitForInput();
      }
    }
  }

  async visitLocations() {
    const locations = this.detective.getAvailableLocations();

    if (locations.length === 0) {
      console.log(chalk.red('\nŞu an ziyaret edilebilecek yeni bir konum yok.'));
      await this.waitForInput();
      return;
    }

    console.log(chalk.bold('\nZiyaret Edilebilecek Konumlar:'));
    console.log(chalk.gray('----------------------------------------'));

    const { location } = await inquirer.prompt([
      {
        type: 'list',
        name: 'location',
        message: 'Nereyi ziyaret etmek istersiniz?',
        choices: [
          ...locations.map(l => ({
            name: l.name,
            value: l
          })),
          { name: 'Geri Dön', value: null }
        ]
      }
    ]);

    if (location) {
      console.log(`\n${chalk.yellow(location.description)}`);
      
      for (const option of location.options) {
        const { action } = await inquirer.prompt([
          {
            type: 'confirm',
            name: 'action',
            message: `${option.text}?`
          }
        ]);

        if (action) {
          console.log(chalk.green(`\nBulgu: ${option.result}`));
          this.detective.visitLocation(location.id, option.leads);
          this.detective.addToNotebook(option.result);
        }
      }

      await this.waitForInput();
    }
  }

  async interrogateSuspects() {
    const suspects = this.detective.getAvailableSuspects();

    if (suspects.length === 0) {
      console.log(chalk.red('\nŞu an sorgulanabilecek yeni bir şüpheli yok.'));
      await this.waitForInput();
      return;
    }

    console.log(chalk.bold('\nSorgulanabilecek Şüpheliler:'));
    console.log(chalk.gray('----------------------------------------'));

    const { suspect } = await inquirer.prompt([
      {
        type: 'list',
        name: 'suspect',
        message: 'Kiminle konuşmak istersiniz?',
        choices: [
          ...suspects.map(s => ({
            name: s.name,
            value: s
          })),
          { name: 'Geri Dön', value: null }
        ]
      }
    ]);

    if (suspect) {
      console.log(`\n${chalk.yellow(suspect.description)}`);
      
      for (const option of suspect.options) {
        const { action } = await inquirer.prompt([
          {
            type: 'confirm',
            name: 'action',
            message: `${option.text}?`
          }
        ]);

        if (action) {
          console.log(chalk.green(`\nBulgu: ${option.result}`));
          this.detective.interviewSuspect(suspect.id, option.leads);
          this.detective.addToNotebook(option.result);
        }
      }

      await this.waitForInput();
    }
  }

  async checkNotebook() {
    console.log(chalk.bold('\nNot Defteri:'));
    console.log(chalk.gray('----------------------------------------'));
    
    if (this.detective.notebook.length === 0) {
      console.log(chalk.yellow('Not defteri henüz boş.'));
    } else {
      this.detective.notebook.forEach(note => {
        console.log(`${chalk.gray(note.time)}: ${note.note}`);
      });
    }

    await this.waitForInput();
  }

  async solveCrime(case_) {
    const progress = this.detective.getProgress();
    
    if (!this.detective.canSolveCase()) {
      console.log(chalk.red('\nHenüz vakayı çözecek kadar kanıt toplamadınız!'));
      console.log(chalk.yellow('\nİlerlemeniz:'));
      console.log(chalk.gray(`- İpuçları: ${progress.clues}/2 (minimum 2 gerekli)`));
      console.log(chalk.gray(`- Ziyaret edilen konumlar: ${progress.locations}/1 (minimum 1 gerekli)`));
      console.log(chalk.gray(`- Sorgulanan şüpheliler: ${progress.suspects}/1 (minimum 1 gerekli)`));
      console.log(chalk.gray(`- Son kanıt bulundu mu: ${progress.hasFinalDeduction ? 'Evet' : 'Hayır'} (gerekli)`));
      
      if (!progress.hasFinalDeduction) {
        console.log(chalk.yellow('\nİPUCU: Tüm şüphelileri sorgulamadan ve son kanıtı bulmadan vakayı çözemezsiniz.'));
      }
      
      await this.waitForInput();
      return false;
    }

    const { accusation } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'accusation',
        message: 'Tüm kanıtları topladınız. Suçlamaya hazır mısınız?',
        default: true
      }
    ]);

    if (!accusation) {
      return false;
    }

    const { suspect } = await inquirer.prompt([
      {
        type: 'list',
        name: 'suspect',
        message: 'Kimi suçluyorsunuz?',
        choices: case_.suspects.map(s => ({
          name: s.name,
          value: s.id
        }))
      }
    ]);

    if (suspect === case_.solution.killer) {
      console.log(chalk.green.bold('\nTebrikler! Vakayı başarıyla çözdünüz!'));
      console.log(chalk.yellow(`\nMotif: ${case_.solution.motive}`));
      console.log('\nKanıtlar:');
      case_.solution.evidence.forEach(e => console.log(chalk.gray(`- ${e}`)));
      
      await this.waitForInput();
      return true;
    } else {
      console.log(chalk.red('\nYanlış şüpheli! Tüm ipuçlarını tekrar gözden geçirin.'));
      await this.waitForInput();
      return false;
    }
  }

  async showTutorial() {
    console.clear();
    console.log(chalk.bold('\nNasıl Oynanır:'));
    console.log(chalk.gray('----------------------------------------'));
    console.log(`
1. Her vaka benzersiz ipuçları, konumlar ve şüpheliler içerir.
2. İpuçlarını inceleyin ve yeni kanıtlar toplayın.
3. Keşfettiğiniz konumları ziyaret edin.
4. Şüphelileri sorgulayın ve ifadelerini alın.
5. Not defterinizi kullanarak bulgularınızı takip edin.
6. Yeterli kanıt topladığınızda vakayı çözmeye çalışın.

${chalk.yellow('İpucu:')} Her seçiminiz sizi yeni ipuçlarına yönlendirebilir.
    `);
    
    await this.waitForInput();
  }

  async waitForInput() {
    await inquirer.prompt([
      {
        type: 'confirm',
        name: 'continue',
        message: 'Devam etmek için Enter',
        default: true
      }
    ]);
  }
}

const game = new Game();
game.start();