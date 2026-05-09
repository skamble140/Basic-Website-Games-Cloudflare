export type GameType = 'tic-tac-toe' | '2048'

export type TicTacToeWinner = 'X' | 'O' | 'draw' | null
export type Game2048Winner = 'player' | null

export interface GameResult {
  id: string
  gameType: GameType
  score: number
  winner?: TicTacToeWinner | Game2048Winner
  duration: number // seconds
  timestamp: number
  moves: number
  boardState?: any // Optional serialized board state
}

export interface TicTacToeState {
  board: ('X' | 'O' | null)[][]
  currentPlayer: 'X' | 'O'
  winner: TicTacToeWinner
  isDraw: boolean
  moves: number
  scores: { X: number; O: number }
  gameStarted: boolean
  gameEnded: boolean
}

export interface Game2048State {
  grid: number[][]
  score: number
  bestScore: number
  gameOver: boolean
  won: boolean
  moves: number
  lastMove: 'up' | 'down' | 'left' | 'right' | null
}

export interface GameStats {
  totalGames: number
  wins: number
  losses: number
  draws: number
  averageScore: number
  bestScore: number
  totalPlayTime: number
}

export interface GameConfig {
  soundEnabled: boolean
  animationsEnabled: boolean
  difficulty: 'easy' | 'medium' | 'hard'
}