import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import { ExamTask, ExamTaskReview } from './ExamTask';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const question = {
  card: { q: 'Read the log' },
  correct: [1, 0],
  task: { exhibit: '09:14 LOGIN_OK', rows: [{ label: 'Account', options: ['ana', 'ben'] }, { label: 'Attack', options: ['Spraying', 'XSS'] }] },
};
const render = (element) => {
  let tree;
  act(() => { tree = TestRenderer.create(element); });
  return tree;
};

describe('exam task', () => {
  it('keeps the other rows when one is chosen, and can clear a row', () => {
    const onAnswer = vi.fn();
    const [first, second] = render(<ExamTask question={question} answer={[1, null]} onAnswer={onAnswer} />).root.findAllByType('select');
    act(() => second.props.onChange({ target: { value: '0' } }));
    expect(onAnswer).toHaveBeenLastCalledWith([1, 0]);
    act(() => first.props.onChange({ target: { value: '' } }));
    expect(onAnswer).toHaveBeenLastCalledWith([null, null]);
  });

  it('shows the right answer for each row, even when nothing was chosen', () => {
    const text = JSON.stringify(render(<ExamTaskReview question={question} answer={undefined} />).toJSON());
    expect(text).toContain('ben');
    expect(text).toContain('Spraying');
    expect(text).toContain('Not answered');
  });
});
