import { describe, expect, it } from 'vitest';
import { distribute } from '@/domain/layout';

describe('distribute', () => {
  it('espaça as caixas igualmente mantendo as extremidades', () => {
    const out = distribute(
      [
        { id: 'a', x: 0, y: 0, w: 20, h: 10 },
        { id: 'b', x: 30, y: 0, w: 20, h: 10 },
        { id: 'c', x: 200, y: 0, w: 20, h: 10 },
      ],
      'horizontal',
    );
    expect(out.get('a')?.x).toBe(0);
    expect(out.get('b')?.x).toBe(100);
    expect(out.get('c')?.x).toBe(200);
  });
});
