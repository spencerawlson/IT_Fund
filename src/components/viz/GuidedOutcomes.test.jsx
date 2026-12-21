import React from 'react';
import { describe, expect, it } from 'vitest';
import TestRenderer, { act } from 'react-test-renderer';
import SwitchFoundations from './SwitchFoundations';
import Osi3D from '../three/Osi3D';

function render(Component) {
  let view;
  act(() => { view = TestRenderer.create(<Component />); });
  return view;
}

function button(view, label) {
  return view.root.findAllByType('button').find(node => node.props.children === label);
}

function click(view, label) {
  act(() => button(view, label).props.onClick());
}

function layerButton(view, level) {
  return view.root.findAllByType('button').find(node =>
    Array.isArray(node.props.children) && node.props.children[0]?.props?.children === level);
}

describe('Visual Lab guided outcomes', () => {
  it('shows flooding, learning from a reply, then single-port forwarding', () => {
    const view = render(SwitchFoundations);
    const status = () => view.root.findByProps({role:'status'}).props.children;
    click(view,'Send A to B');
    expect(status()).toContain('ports 2 and 3');
    const reply = view.root.findAllByType('button').find(node => String(node.props.children).startsWith('Send B'));
    act(() => reply.props.onClick());
    expect(status()).toContain('learned B on port 2');
    click(view,'Send A to B again');
    expect(status()).toContain('only on port 2');
    click(view,'Reset');
    expect(status()).toContain('MAC table is empty');
    act(() => view.unmount());
  });

  it('stops a damaged received frame at Layer 2', () => {
    const view = render(Osi3D);
    const receive = view.root.findAllByType('button').find(node => String(node.props.children).startsWith('Receive'));
    act(() => receive.props.onClick());
    act(() => view.root.findByType('select').props.onChange({target:{value:'damaged'}}));
    expect(button(view,'Next layer')).toBeUndefined();
    act(() => layerButton(view, 2).props.onClick());
    expect(layerButton(view, 2).props['aria-pressed']).toBe(true);
    expect(layerButton(view, 3).props.disabled).toBe(true);
    expect(view.root.findAllByType('p').some(node => String(node.props.children).includes('Frame dropped at Layer 2'))).toBe(true);
    act(() => view.root.findByType('select').props.onChange({target:{value:'valid'}}));
    expect(layerButton(view, 3).props.disabled).toBe(false);
    act(() => layerButton(view, 3).props.onClick());
    expect(layerButton(view, 3).props['aria-pressed']).toBe(true);
    act(() => view.unmount());
  });
});
