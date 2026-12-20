import { describe, expect, it } from 'vitest';
import { RENDERERS } from '../../pages/Lab';
import { VISUAL_EXERCISES } from './visualExercises';

describe('Visual Lab practice scenarios', () => {
  it('gives every renderer exactly one built-in or companion exercise', () => {
    expect([...Object.keys(VISUAL_EXERCISES), 'motherboard', 'server-rack', 'switch', 'rack-server', 'vpc'].sort()).toEqual(Object.keys(RENDERERS).sort());
  });

  it('starts each companion exercise unsolved and describes both outcomes', () => {
    for (const [id, exercise] of Object.entries(VISUAL_EXERCISES)) {
      expect(exercise.initial, id).not.toEqual(exercise.goal);
      for (const values of [exercise.initial, exercise.goal]) {
        expect(values, id).toHaveLength(exercise.controls.length);
        values.forEach((index, i) => expect(exercise.controls[i].options[index], id).toBeTruthy());
        expect(exercise.observe(values), id).toBeTruthy();
      }
    }
  });
});
