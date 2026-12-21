/**
 * Temporary mirror of Part A4 & A6 contracts from krillion-team-plan-corrected.md.
 * Once M1 publishes @krillion/shared, replace these definitions with imports from
 * '@krillion/shared'.
 */

export type RoundState =
  | "LOBBY"
  | "QUESTION_OPEN"
  | "LOCKED"
  | "VERIFYING"
  | "REVIEW"
  | "SCORING"
  | "REVEAL"
  | "FINISHED";

export interface ValidationRuleExample {
  answer: string;
  valid: boolean;
  explanation?: string;
}

export interface ValidationRules {
  instructions: string;
  acceptanceCriteria: string[];
  rejectedExamples: string[];
  examples: ValidationRuleExample[];
}

export interface Question {
  id: string;
  gameId: string;
  position: number;
  text: string;
  maxPoints: number;
  durationS: number;
  validationRules: ValidationRules;
  rubricVersion: number;
}

export interface Answer {
  id: string;
  questionId: string;
  canonical: string;
  source: "admin" | "llm";
  status: "approved" | "pending" | "rejected";
  aliases: string[];
}

export type VerdictStatus = "valid" | "invalid" | "pending";

export interface Verdict {
  status: VerdictStatus;
  answerId: string | null;
  confidence: number;
  source: "bank" | "fuzzy" | "cache" | "llm" | "admin";
  suggestedCanonical: string | null;
}

export interface SubmissionRecord {
  submissionId: string;
  roundId: string;
  playerId: string;
  raw: string;
  normalized: string;
  submittedAt: number;
}

export interface VerdictRecord {
  submissionId: string;
  playerId: string;
  verdict: Verdict;
}

export interface RoundScoreInput {
  playerId: string;
  points: number;
  totalScore: number;
  rank: number;
}

export interface FinalizedSubmissionInput {
  roundId: string;
  questionId: string;
  playerId: string;
  raw: string;
  normalized: string;
  answerId: string | null;
  verdict: VerdictStatus;
  score: number;
  submittedAt: number;
}

export interface UnqueuedSubmission {
  submissionId: string;
  roundId: string;
  questionId: string;
  playerId: string;
  raw: string;
  normalized: string;
  submittedAt: number;
}

export type VerificationJobStatus =
  | "queued"
  | "running"
  | "completed"
  | "failed";

/** Exact A6 IRepo contract implemented by M6 and consumed by M2, M3, M5. */
export interface IRepo {
  getGame(gameId: string): Promise<{ id: string; title: string }>;
  getQuestions(gameId: string): Promise<Question[]>;
  getQuestion(questionId: string): Promise<Question>;
  getAnswers(questionId: string): Promise<Answer[]>;
  addAnswer(a: {
    questionId: string;
    canonical: string;
    aliases: string[];
    source: "admin" | "llm";
    status: "approved" | "pending";
  }): Promise<Answer>;
  addAlias(answerId: string, aliasNormalized: string): Promise<void>;
  upsertPlayer(p: { id: string; displayName: string }): Promise<void>;
  createSubmission(row: {
    roundId: string;
    questionId: string;
    playerId: string;
    raw: string;
    normalized: string;
    submittedAt: number;
  }): Promise<"created" | "duplicate">;
  saveVerdict(row: { submissionId: string; verdict: Verdict }): Promise<void>;
  getSubmissions(questionId: string): Promise<SubmissionRecord[]>;
  getVerdicts(questionId: string): Promise<VerdictRecord[]>;
  saveRoundScores(roundId: string, rows: RoundScoreInput[]): Promise<void>;
  saveSubmissions(rows: FinalizedSubmissionInput[]): Promise<void>;
  saveRoundState(gameId: string, snapshot: unknown): Promise<void>;
}

/** Extended helper methods for recovery sweeps, health checks, and shutdown. */
export interface KrillionRepo extends IRepo {
  ensureRound(row: {
    id?: string;
    gameId: string;
    questionId: string;
    state: RoundState;
    startedAt?: number | null;
    endsAt?: number | null;
  }): Promise<{ id: string }>;
  recordVerificationJob(row: {
    submissionId: string;
    questionId: string;
    status: VerificationJobStatus;
    attempts?: number;
    lastError?: string | null;
  }): Promise<void>;
  getUnqueuedSubmissions(questionId?: string): Promise<UnqueuedSubmission[]>;
  getLatestRoundState(
    gameId: string
  ): Promise<{ snapshot: unknown; createdAt: number } | null>;
  ping(): Promise<boolean>;
  close(): Promise<void>;
}

/** Content file shape matching Contract A11 (content/game.json). */
export interface ContentAnswer {
  canonical: string;
  aliases: string[];
}

export interface ContentQuestion {
  position: number;
  text: string;
  maxPoints: number;
  durationS: number;
  validationRules: ValidationRules;
  rubricVersion: number;
  answers: ContentAnswer[];
}

export interface GameContent {
  gameId: string;
  title: string;
  questions: ContentQuestion[];
}
