// Tournament System Implementation
import { Tournament, TournamentRound, TournamentMatch, User } from '../types/user';

export interface TournamentBracket {
  rounds: TournamentRound[];
  participants: string[];
  currentRound: number;
  status: 'upcoming' | 'ongoing' | 'finished';
}

export interface TournamentSettings {
  name: string;
  mode: 'UTTT' | 'STTT' | 'HTTT';
  timeControl: string;
  variant: string;
  entryFee: number;
  prizePool: number;
  maxParticipants: number;
  minRating: number;
  maxRating: number;
  type: 'single' | 'double';
  startDate: number;
  registrationDeadline: number;
}

export class TournamentSystem {
  private tournaments: Map<string, Tournament> = new Map();
  private brackets: Map<string, TournamentBracket> = new Map();

  // Create new tournament
  createTournament(settings: TournamentSettings): Tournament {
    const tournament: Tournament = {
      id: this.generateTournamentId(),
      name: settings.name,
      type: settings.type,
      mode: settings.mode,
      timeControl: settings.timeControl,
      entryFee: settings.entryFee,
      prizePool: settings.prizePool,
      maxParticipants: settings.maxParticipants,
      currentParticipants: 0,
      startDate: settings.startDate,
      endDate: settings.startDate + this.calculateTournamentDuration(settings),
      status: 'upcoming',
      minRating: settings.minRating,
      maxRating: settings.maxRating,
      rounds: []
    };

    this.tournaments.set(tournament.id, tournament);
    return tournament;
  }

  // Register participant
  registerParticipant(tournamentId: string, userId: string, user: User): boolean {
    const tournament = this.tournaments.get(tournamentId);
    if (!tournament) return false;

    // Check if tournament is still accepting registrations
    if (Date.now() > tournament.startDate - 3600000) { // 1 hour before start
      return false;
    }

    // Check if tournament is full
    if (tournament.currentParticipants >= tournament.maxParticipants) {
      return false;
    }

    // Check rating requirements
    const userRating = user.rating[tournament.mode];
    if (userRating < tournament.minRating || userRating > tournament.maxRating) {
      return false;
    }

    // Check if user is already registered
    if (tournament.rounds.length > 0 && 
        tournament.rounds[0].matches.some(match => 
          match.player1 === userId || match.player2 === userId
        )) {
      return false;
    }

    tournament.currentParticipants++;
    return true;
  }

  // Start tournament
  startTournament(tournamentId: string): boolean {
    const tournament = this.tournaments.get(tournamentId);
    if (!tournament) return false;

    if (tournament.status !== 'upcoming') return false;
    if (tournament.currentParticipants < 2) return false;

    // Create bracket
    const bracket = this.createBracket(tournament);
    this.brackets.set(tournamentId, bracket);

    // Update tournament status
    tournament.status = 'ongoing';
    tournament.rounds = bracket.rounds;

    return true;
  }

  // Create tournament bracket
  private createBracket(tournament: Tournament): TournamentBracket {
    const participants = this.getParticipants(tournament);
    const rounds: TournamentRound[] = [];
    
    let currentParticipants = [...participants];
    let roundNumber = 1;

    // Create rounds until we have a winner
    while (currentParticipants.length > 1) {
      const matches: TournamentMatch[] = [];
      const nextRoundParticipants: string[] = [];

      // Create matches for current round
      for (let i = 0; i < currentParticipants.length; i += 2) {
        const match: TournamentMatch = {
          id: this.generateMatchId(),
          player1: currentParticipants[i],
          player2: currentParticipants[i + 1] || 'bye', // Bye for odd numbers
          result: 'ongoing',
          gameId: undefined
        };

        matches.push(match);
        
        // For bye, advance the player automatically
        if (currentParticipants[i + 1] === undefined) {
          nextRoundParticipants.push(currentParticipants[i]);
        }
      }

      rounds.push({
        round: roundNumber,
        matches,
        status: 'upcoming'
      });

      // Prepare for next round
      currentParticipants = nextRoundParticipants;
      roundNumber++;
    }

    return {
      rounds,
      participants,
      currentRound: 1,
      status: 'upcoming'
    };
  }

  // Get tournament participants (mock implementation)
  private getParticipants(tournament: Tournament): string[] {
    // In a real implementation, this would get actual registered participants
    const participants: string[] = [];
    for (let i = 0; i < tournament.currentParticipants; i++) {
      participants.push(`player_${i + 1}`);
    }
    return participants;
  }

  // Record match result
  recordMatchResult(tournamentId: string, matchId: string, result: 'player1' | 'player2' | 'draw'): boolean {
    const tournament = this.tournaments.get(tournamentId);
    const bracket = this.brackets.get(tournamentId);
    
    if (!tournament || !bracket) return false;

    // Find the match
    let match: TournamentMatch | null = null;
    let roundIndex = -1;
    let matchIndex = -1;

    for (let r = 0; r < bracket.rounds.length; r++) {
      for (let m = 0; m < bracket.rounds[r].matches.length; m++) {
        if (bracket.rounds[r].matches[m].id === matchId) {
          match = bracket.rounds[r].matches[m];
          roundIndex = r;
          matchIndex = m;
          break;
        }
      }
      if (match) break;
    }

    if (!match) return false;

    // Update match result
    match.result = result;
    bracket.rounds[roundIndex].matches[matchIndex] = match;

    // Check if round is complete
    const currentRound = bracket.rounds[roundIndex];
    const allMatchesComplete = currentRound.matches.every(m => m.result !== 'ongoing');
    
    if (allMatchesComplete) {
      currentRound.status = 'finished';
      
      // Advance winners to next round
      if (roundIndex < bracket.rounds.length - 1) {
        this.advanceWinners(bracket, roundIndex);
        bracket.currentRound = roundIndex + 2;
      } else {
        // Tournament finished
        bracket.status = 'finished';
        tournament.status = 'finished';
        tournament.endDate = Date.now();
      }
    }

    return true;
  }

  // Advance winners to next round
  private advanceWinners(bracket: TournamentBracket, roundIndex: number): void {
    const currentRound = bracket.rounds[roundIndex];
    const nextRound = bracket.rounds[roundIndex + 1];
    
    if (!nextRound) return;

    const winners: string[] = [];
    
    // Collect winners from current round
    for (const match of currentRound.matches) {
      if (match.result === 'player1') {
        winners.push(match.player1);
      } else if (match.result === 'player2') {
        winners.push(match.player2);
      }
      // Draw handling would depend on tournament rules
    }

    // Update next round matches
    let winnerIndex = 0;
    for (let i = 0; i < nextRound.matches.length; i++) {
      const match = nextRound.matches[i];
      
      if (match.player1 === 'bye' && winners[winnerIndex]) {
        match.player1 = winners[winnerIndex];
        winnerIndex++;
      }
      
      if (match.player2 === 'bye' && winners[winnerIndex]) {
        match.player2 = winners[winnerIndex];
        winnerIndex++;
      }
    }

    // Activate next round
    nextRound.status = 'ongoing';
  }

  // Get tournament bracket
  getTournamentBracket(tournamentId: string): TournamentBracket | null {
    return this.brackets.get(tournamentId) || null;
  }

  // Get tournament by ID
  getTournament(tournamentId: string): Tournament | null {
    return this.tournaments.get(tournamentId) || null;
  }

  // Get all tournaments
  getAllTournaments(): Tournament[] {
    return Array.from(this.tournaments.values());
  }

  // Get tournaments by status
  getTournamentsByStatus(status: 'upcoming' | 'ongoing' | 'finished'): Tournament[] {
    return this.getAllTournaments().filter(t => t.status === status);
  }

  // Calculate tournament duration
  private calculateTournamentDuration(settings: TournamentSettings): number {
    const participants = settings.maxParticipants;
    const rounds = Math.ceil(Math.log2(participants));
    
    // Estimate time per round based on time control
    let timePerRound = 0;
    switch (settings.timeControl) {
      case 'light': timePerRound = 300000; break; // 5 minutes
      case 'hyperbullet': timePerRound = 600000; break; // 10 minutes
      case 'bullet': timePerRound = 1800000; break; // 30 minutes
      case 'blitz': timePerRound = 3600000; break; // 1 hour
      case 'rapid': timePerRound = 7200000; break; // 2 hours
      case 'ordinary': timePerRound = 14400000; break; // 4 hours
      default: timePerRound = 3600000; // 1 hour default
    }

    return rounds * timePerRound;
  }

  // Generate tournament ID
  private generateTournamentId(): string {
    return 'tournament_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Generate match ID
  private generateMatchId(): string {
    return 'match_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Get tournament standings
  getTournamentStandings(tournamentId: string): { playerId: string; wins: number; losses: number; draws: number; points: number }[] {
    const bracket = this.brackets.get(tournamentId);
    if (!bracket) return [];

    const standings = new Map<string, { wins: number; losses: number; draws: number; points: number }>();

    // Initialize all participants
    for (const participant of bracket.participants) {
      standings.set(participant, { wins: 0, losses: 0, draws: 0, points: 0 });
    }

    // Count results from all matches
    for (const round of bracket.rounds) {
      for (const match of round.matches) {
        if (match.result === 'player1') {
          const player1Stats = standings.get(match.player1)!;
          player1Stats.wins++;
          player1Stats.points += 1;
          
          const player2Stats = standings.get(match.player2)!;
          player2Stats.losses++;
        } else if (match.result === 'player2') {
          const player1Stats = standings.get(match.player1)!;
          player1Stats.losses++;
          
          const player2Stats = standings.get(match.player2)!;
          player2Stats.wins++;
          player2Stats.points += 1;
        } else if (match.result === 'draw') {
          const player1Stats = standings.get(match.player1)!;
          player1Stats.draws++;
          player1Stats.points += 0.5;
          
          const player2Stats = standings.get(match.player2)!;
          player2Stats.draws++;
          player2Stats.points += 0.5;
        }
      }
    }

    // Convert to array and sort by points
    return Array.from(standings.entries())
      .map(([playerId, stats]) => ({ playerId, ...stats }))
      .sort((a, b) => b.points - a.points);
  }

  // Get prize distribution
  getPrizeDistribution(tournamentId: string): { position: number; prize: number; percentage: number }[] {
    const tournament = this.tournaments.get(tournamentId);
    if (!tournament) return [];

    const totalPrize = tournament.prizePool;
    const participants = tournament.currentParticipants;

    // Standard prize distribution
    const distribution = [
      { position: 1, percentage: 0.5 }, // 50% for 1st place
      { position: 2, percentage: 0.3 }, // 30% for 2nd place
      { position: 3, percentage: 0.2 }  // 20% for 3rd place
    ];

    return distribution.map(dist => ({
      position: dist.position,
      prize: Math.floor(totalPrize * dist.percentage),
      percentage: dist.percentage
    }));
  }
}
