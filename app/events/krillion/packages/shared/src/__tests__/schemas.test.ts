import { describe, expect, it } from 'vitest';
import {
  AnswerSubmitSchema,
  JoinBodySchema,
  ReviewApproveSchema,
} from '../schemas.js';

describe('Zod schemas', () => {
  it('validates JoinBodySchema and rejects short/long names', () => {
    expect(JoinBodySchema.safeParse({ code: 'KRILLION26', name: '  Roohit  ' }).success).toBe(true);
    expect(JoinBodySchema.safeParse({ code: 'KRILLION26', name: 'A' }).success).toBe(false);
    expect(JoinBodySchema.safeParse({ code: 'KRILLION26', name: 'x'.repeat(21) }).success).toBe(false);
    expect(JoinBodySchema.safeParse({ code: '', name: 'Alice' }).success).toBe(false);
  });

  it('validates AnswerSubmitSchema length bounds', () => {
    expect(AnswerSubmitSchema.safeParse({ questionId: 'q1', text: 'Apple' }).success).toBe(true);
    expect(AnswerSubmitSchema.safeParse({ questionId: 'q1', text: '   ' }).success).toBe(false);
    expect(
      AnswerSubmitSchema.safeParse({ questionId: 'q1', text: 'a'.repeat(61) }).success
    ).toBe(false);
  });

  it('enforces exactly one of answerId or newCanonical on ReviewApproveSchema', () => {
    expect(
      ReviewApproveSchema.safeParse({
        questionId: 'q1',
        normalized: 'mango',
        answerId: 'ans-1',
      }).success
    ).toBe(true);

    expect(
      ReviewApproveSchema.safeParse({
        questionId: 'q1',
        normalized: 'mango',
        newCanonical: 'Mango',
      }).success
    ).toBe(true);

    expect(
      ReviewApproveSchema.safeParse({
        questionId: 'q1',
        normalized: 'mango',
      }).success
    ).toBe(false);

    expect(
      ReviewApproveSchema.safeParse({
        questionId: 'q1',
        normalized: 'mango',
        answerId: 'ans-1',
        newCanonical: 'Mango',
      }).success
    ).toBe(false);
  });
});
