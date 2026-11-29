import { describe, expect, it, vi } from 'vitest';
import { ClosedTabStack, TabCloser, type ClosableTabEntry } from '../../src/main/tabs/closer.js';

describe('ClosedTabStack (#30)', () => {
  it('restores closed tabs in LIFO order and skips about:blank', () => {
    const stack = new ClosedTabStack(3);
    expect(stack.push({ url: 'about:blank', title: 'New Tab', pinned: false, closedAt: 1 })).toBe(
      false,
    );

    stack.push({ url: 'https://1.test', title: '1', pinned: false, closedAt: 2 });
    stack.push({ url: 'https://2.test', title: '2', pinned: false, closedAt: 3 });
    stack.push({ url: 'https://3.test', title: '3', pinned: false, closedAt: 4 });
    stack.push({ url: 'https://4.test', title: '4', pinned: true, closedAt: 5 });

    expect(stack.size()).toBe(3);
    expect(stack.pop()?.url).toBe('https://4.test');
    expect(stack.pop()?.url).toBe('https://3.test');
    expect(stack.pop()?.url).toBe('https://2.test');
    expect(stack.pop()).toBeNull();
  });
});

describe('TabCloser (#30)', () => {
  it('disposes view, records snapshot, and selects adjacent tab on close', () => {
    const closer = new TabCloser();
    const dispose1 = vi.fn();
    const dispose2 = vi.fn();
    const tabs: ClosableTabEntry[] = [
      { id: 't1', url: 'https://a.test', title: 'A', pinned: false, disposeView: dispose1 },
      { id: 't2', url: 'https://b.test', title: 'B', pinned: false, disposeView: dispose2 },
      { id: 't3', url: 'https://c.test', title: 'C', pinned: false },
    ];

    const res = closer.closeTab(tabs, 't2', 't2');
    expect(res).toEqual({ closedId: 't2', nextActiveId: 't3', recordedInStack: true });
    expect(dispose2).toHaveBeenCalledTimes(1);
    expect(closer.reopenLastClosed()?.url).toBe('https://b.test');
  });
});
