// Local test/typecheck shim for @krillion/shared matching Part A of krillion-team-plan-corrected.md.
// Remove this file and the tsconfig/vitest alias once M1 publishes the real packages/shared package.

import { z } from 'zod';

export const MAX_ANSWER_LEN = 60;
export const SUBMIT_GRACE_MS = 300;
export const LLM_AUTO_ACCEPT = 0.85;
export const LLM_AUTO_REJECT = 0.95;
export const LLM_TIMEOUT_MS = 4000;
export const LLM_CONCURRENCY = 8;
export const LEADERBOARD_THROTTLE_MS = 1000;
export const JOIN_NAME_MIN = 2;
export const JOIN_NAME_MAX = 20;
export const VALIDATOR_VERSION = 'v1';

export type RoundState =
  | 'LOBBY'
  | 'QUESTION_OPEN'
  | 'LOCKED'
  | 'VERIFYING'
  | 'REVIEW'
  | 'SCORING'
  | 'REVEAL'
  | 'FINISHED';

export interface Question {
  id: string;
  gameId: string;
  position: number;
  text: string;
  maxPoints: number;
  durationS: number;
  validationRules: {
    instructions: string;
    acceptanceCriteria: string[];
    rejectedExamples: string[];
    examples: { answer: string; valid: boolean; explanation?: string }[];
  };
  rubricVersion: number;
}

export interface Answer {
  id: string;
  questionId: string;
  canonical: string;
  source: 'admin' | 'llm';
  status: 'approved' | 'pending' | 'rejected';
  aliases: string[];
}

export type VerdictStatus = 'valid' | 'invalid' | 'pending';

export interface Verdict {
  status: VerdictStatus;
  answerId: string | null;
  confidence: number;
  source: 'bank' | 'fuzzy' | 'cache' | 'llm' | 'admin';
  suggestedCanonical: string | null;
}

export interface StoredSubmission {
  raw: string;
  normalized: string;
  submittedAt: number;
}

export interface LeaderboardEntry {
  playerId: string;
  name: string;
  score: number;
  rank: number;
}

export interface PendingGroup {
  normalized: string;
  rawExamples: string[];
  playerCount: number;
  suggestedCanonical: string | null;
  confidence: number;
}

export interface RevealPayload {
  questionId: string;
  yourRaw: string | null;
  yourCanonical: string | null;
  valid: boolean;
  matchedCount: number;
  validTotal: number;
  points: number;
  totalScore: number;
  distribution: { canonical: string; count: number }[];
}

export interface StateSnapshotPayload {
  state: RoundState;
  serverNow: number;
  questionIndex: number;
  totalQuestions: number;
  question: { id: string; text: string; maxPoints: number; endsAt: number | null } | null;
  paused: boolean;
  remainingMs: number | null;
  answered: boolean;
  myAnswer: string | null;
  myTotalScore: number;
  reveal: RevealPayload | null;
}

export interface QuestionOpenPayload {
  questionId: string;
  text: string;
  maxPoints: number;
  endsAt: number;
  serverNow: number;
  index: number;
  total: number;
}

export interface AnswerAckPayload {
  questionId: string;
  accepted: boolean;
  reason?: 'late' | 'duplicate' | 'invalid' | 'closed';
}

export interface RoundLockedPayload {
  questionId: string;
}

export interface RoundVerifyingPayload {
  questionId: string;
}

export interface LeaderboardUpdatePayload {
  top: LeaderboardEntry[];
  me: LeaderboardEntry | null;
}

export interface GameFinishedPayload {
  top: LeaderboardEntry[];
  me: LeaderboardEntry | null;
}

export interface ErrorFatalPayload {
  code: 'kicked' | 'unauthorized';
}

export interface AnswerSubmitPayload {
  questionId: string;
  text: string;
}

export interface AdminAck<T = undefined> {
  ok: boolean;
  error?: string;
  data?: T;
}

export interface AdminStatePayload {
  state: RoundState;
  questionIndex: number;
  totalQuestions: number;
  endsAt: number | null;
  paused: boolean;
  question: Question | null;
}

export interface AdminCountsPayload {
  questionId: string | null;
  answered: number;
  connected: number;
}

export interface AdminPendingPayload {
  questionId: string;
  count: number;
}

export interface AdminLeaderboardPayload {
  top: LeaderboardEntry[];
}

export interface ReviewListPayload {
  questionId: string;
}

export interface ReviewApprovePayload {
  questionId: string;
  normalized: string;
  answerId?: string;
  newCanonical?: string;
}

export interface ReviewRejectPayload {
  questionId: string;
  normalized: string;
}

export const EV = {
  STATE_SNAPSHOT: 'state:snapshot',
  QUESTION_OPEN: 'question:open',
  ANSWER_ACK: 'answer:ack',
  ROUND_LOCKED: 'round:locked',
  ROUND_VERIFYING: 'round:verifying',
  ROUND_REVEAL: 'round:reveal',
  LEADERBOARD_UPDATE: 'leaderboard:update',
  GAME_FINISHED: 'game:finished',
  ERROR_FATAL: 'error:fatal',
  ANSWER_SUBMIT: 'answer:submit',
  STATE_RESYNC: 'state:resync',
  ADMIN_ROUND_START: 'round:start',
  ADMIN_ROUND_LOCK: 'round:lock',
  ADMIN_ROUND_FORCE_CONTINUE: 'round:forceContinue',
  ADMIN_ROUND_PAUSE: 'round:pause',
  ADMIN_ROUND_RESUME: 'round:resume',
  ADMIN_ROUND_SKIP: 'round:skip',
  ADMIN_REVIEW_LIST: 'review:list',
  ADMIN_REVIEW_APPROVE: 'review:approve',
  ADMIN_REVIEW_REJECT: 'review:reject',
  ADMIN_STATE: 'admin:state',
  ADMIN_COUNTS: 'admin:counts',
  ADMIN_PENDING: 'admin:pending',
  ADMIN_LEADERBOARD: 'admin:leaderboard',
} as const;

export interface ServerToClientEvents {
  'state:snapshot': (payload: StateSnapshotPayload) => void;
  'question:open': (payload: QuestionOpenPayload) => void;
  'answer:ack': (payload: AnswerAckPayload) => void;
  'round:locked': (payload: RoundLockedPayload) => void;
  'round:verifying': (payload: RoundVerifyingPayload) => void;
  'round:reveal': (payload: RevealPayload) => void;
  'leaderboard:update': (payload: LeaderboardUpdatePayload) => void;
  'game:finished': (payload: GameFinishedPayload) => void;
  'error:fatal': (payload: ErrorFatalPayload) => void;
}

export interface ClientToServerEvents {
  'answer:submit': (payload: AnswerSubmitPayload) => void;
  'state:resync': () => void;
}

export interface AdminServerToClientEvents {
  'admin:state': (payload: AdminStatePayload) => void;
  'admin:counts': (payload: AdminCountsPayload) => void;
  'admin:pending': (payload: AdminPendingPayload) => void;
  'admin:leaderboard': (payload: AdminLeaderboardPayload) => void;
}

export interface AdminClientToServerEvents {
  'round:start': (ack?: (res: AdminAck) => void) => void;
  'round:lock': (ack?: (res: AdminAck) => void) => void;
  'round:forceContinue': (ack?: (res: AdminAck) => void) => void;
  'round:pause': (ack?: (res: AdminAck) => void) => void;
  'round:resume': (ack?: (res: AdminAck) => void) => void;
  'round:skip': (ack?: (res: AdminAck) => void) => void;
  'review:list': (payload: ReviewListPayload, ack?: (res: AdminAck<PendingGroup[]>) => void) => void;
  'review:approve': (payload: ReviewApprovePayload, ack?: (res: AdminAck) => void) => void;
  'review:reject': (payload: ReviewRejectPayload, ack?: (res: AdminAck) => void) => void;
}

export const JoinBodySchema = z.object({
  code: z.string().min(1).max(64),
  name: z.string().trim().min(JOIN_NAME_MIN).max(JOIN_NAME_MAX),
});
export type JoinBody = z.infer<typeof JoinBodySchema>;

export const HostLoginBodySchema = z.object({
  secret: z.string().min(1).max(256),
});
export type HostLoginBody = z.infer<typeof HostLoginBodySchema>;

export const AnswerSubmitSchema = z.object({
  questionId: z.string().min(1).max(128),
  text: z.string().min(1).max(MAX_ANSWER_LEN),
});

export const ReviewListSchema = z.object({
  questionId: z.string().min(1).max(128),
});

export const ReviewApproveSchema = z
  .object({
    questionId: z.string().min(1).max(128),
    normalized: z.string().min(1).max(MAX_ANSWER_LEN),
    answerId: z.string().min(1).max(128).optional(),
    newCanonical: z.string().trim().min(1).max(MAX_ANSWER_LEN).optional(),
  })
  .refine((v) => (v.answerId ? 1 : 0) + (v.newCanonical ? 1 : 0) === 1, {
    message: 'Provide exactly one of answerId or newCanonical',
  });

export const ReviewRejectSchema = z.object({
  questionId: z.string().min(1).max(128),
  normalized: z.string().min(1).max(MAX_ANSWER_LEN),
});

export const K = {
  gameState: (gameId: string) => `game:${gameId}:state`,
  players: (gameId: string) => `game:${gameId}:players`,
  session: (playerId: string) => `session:${playerId}`,
  answers: (questionId: string) => `q:${questionId}:answers`,
  verdicts: (questionId: string) => `q:${questionId}:verdicts`,
  bank: (questionId: string) => `q:${questionId}:bank`,
  answerMeta: (questionId: string) => `q:${questionId}:answerMeta`,
  pending: (questionId: string) => `q:${questionId}:pending`,
  verdictCache: (
    questionId: string,
    rubricVersion: number,
    validatorVersion: string,
    hash: string,
  ) => `vc:${questionId}:${rubricVersion}:${validatorVersion}:${hash}`,
  leaderboard: (gameId: string) => `lb:${gameId}`,
} as const;

export interface IRoundManager {
  getState(): Promise<{
    state: RoundState;
    questionIndex: number;
    endsAt: number | null;
    paused: boolean;
  }>;
  startQuestion(): Promise<void>;
  lockNow(): Promise<void>;
  forceContinue(): Promise<void>;
  reveal(): Promise<void>;
  pause(): Promise<void>;
  resume(): Promise<void>;
  skipQuestion(): Promise<void>;
  onStateChange(cb: (s: RoundState) => void): void;
}

export interface IVerification {
  enqueue(job: {
    submissionId: string;
    roundId: string;
    questionId: string;
    playerId: string;
    raw: string;
    normalized: string;
  }): Promise<void>;
  drain(questionId: string): Promise<void>;
  pendingCount(questionId: string): Promise<number>;
  getPendingGroups(questionId: string): Promise<PendingGroup[]>;
  approve(
    questionId: string,
    normalized: string,
    target: { answerId: string } | { newCanonical: string },
  ): Promise<void>;
  reject(questionId: string, normalized: string): Promise<void>;
  onPendingChange(cb: (questionId: string, count: number) => void): void;
}

export interface IRepo {
  getGame(gameId: string): Promise<{ id: string; title: string }>;
  getQuestions(gameId: string): Promise<Question[]>;
  getQuestion(questionId: string): Promise<Question>;
  getAnswers(questionId: string): Promise<Answer[]>;
  addAnswer(a: {
    questionId: string;
    canonical: string;
    aliases: string[];
    source: 'admin' | 'llm';
    status: 'approved' | 'pending';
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
  }): Promise<'created' | 'duplicate'>;
  saveVerdict(row: { submissionId: string; verdict: Verdict }): Promise<void>;
  getSubmissions(
    questionId: string,
  ): Promise<
    {
      submissionId: string;
      roundId: string;
      playerId: string;
      raw: string;
      normalized: string;
      submittedAt: number;
    }[]
  >;
  getVerdicts(
    questionId: string,
  ): Promise<{ submissionId: string; playerId: string; verdict: Verdict }[]>;
  saveRoundScores(
    roundId: string,
    rows: { playerId: string; points: number; totalScore: number; rank: number }[],
  ): Promise<void>;
  saveSubmissions(
    rows: {
      roundId: string;
      questionId: string;
      playerId: string;
      raw: string;
      normalized: string;
      answerId: string | null;
      verdict: VerdictStatus;
      score: number;
      submittedAt: number;
    }[],
  ): Promise<void>;
  saveRoundState(gameId: string, snapshot: unknown): Promise<void>;
}

export function normalize(raw: string): string {
  try {
    return raw
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, MAX_ANSWER_LEN)
      .trim();
  } catch {
    return '';
  }
}

export function scoreFor(count: number, validTotal: number, maxPoints: number): number {
  if (validTotal <= 0) return 0;
  if (validTotal === 1) return maxPoints;
  return Math.round(maxPoints * (1 - count / validTotal));
}

export function computeRoundScores(args: {
  maxPoints: number;
  validAnswerIdByPlayer: Record<string, string | null>;
}): {
  pointsByPlayer: Record<string, number>;
  countByAnswer: Record<string, number>;
  validTotal: number;
} {
  const countByAnswer: Record<string, number> = {};
  let validTotal = 0;

  for (const answerId of Object.values(args.validAnswerIdByPlayer)) {
    if (answerId === null) continue;
    validTotal += 1;
    countByAnswer[answerId] = (countByAnswer[answerId] ?? 0) + 1;
  }

  const pointsByPlayer: Record<string, number> = {};
  for (const [playerId, answerId] of Object.entries(args.validAnswerIdByPlayer)) {
    if (answerId === null) {
      pointsByPlayer[playerId] = 0;
      continue;
    }
    const count = countByAnswer[answerId] ?? 0;
    pointsByPlayer[playerId] = scoreFor(count, validTotal, args.maxPoints);
  }

  return { pointsByPlayer, countByAnswer, validTotal };
}
