export class Detective {
  constructor() {
    this.discoveredClues = new Set();
    this.visitedLocations = new Set();
    this.interviewedSuspects = new Set();
    this.discoveredLeads = new Set();
    this.currentCase = null;
    this.notebook = [];
  }

  startCase(case_) {
    this.currentCase = case_;
    this.discoveredClues.clear();
    this.visitedLocations.clear();
    this.interviewedSuspects.clear();
    this.discoveredLeads.clear();
    this.notebook = [];
  }

  addClue(clueId, leads) {
    this.discoveredClues.add(clueId);
    if (leads) {
      leads.forEach(lead => this.discoveredLeads.add(lead));
    }
  }

  visitLocation(locationId, leads) {
    this.visitedLocations.add(locationId);
    if (leads) {
      leads.forEach(lead => this.discoveredLeads.add(lead));
    }
  }

  interviewSuspect(suspectId, leads) {
    this.interviewedSuspects.add(suspectId);
    if (leads) {
      leads.forEach(lead => this.discoveredLeads.add(lead));
    }
  }

  addToNotebook(note) {
    this.notebook.push({
      time: new Date().toLocaleTimeString(),
      note
    });
  }

  canSolveCase() {
    // Vakayı çözmek için gereken minimum şartlar
    const hasEnoughClues = this.discoveredClues.size >= 2;
    const hasVisitedLocation = this.visitedLocations.size >= 1;
    const hasInterviewedSuspect = this.interviewedSuspects.size >= 1;
    const hasFinalDeduction = this.discoveredLeads.has('final-deduction');

    return hasEnoughClues && hasVisitedLocation && hasInterviewedSuspect && hasFinalDeduction;
  }

  getAvailableLocations() {
    return this.currentCase.locations.filter(loc => 
      !this.visitedLocations.has(loc.id) && 
      this.discoveredLeads.has(loc.id)
    );
  }

  getAvailableSuspects() {
    return this.currentCase.suspects.filter(sus => 
      !this.interviewedSuspects.has(sus.id) && 
      this.discoveredLeads.has(sus.id)
    );
  }

  getProgress() {
    return {
      clues: this.discoveredClues.size,
      locations: this.visitedLocations.size,
      suspects: this.interviewedSuspects.size,
      hasFinalDeduction: this.discoveredLeads.has('final-deduction')
    };
  }
}