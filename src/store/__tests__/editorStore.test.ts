import { beforeEach, describe, expect, it } from 'vitest';
import { createDiagram, createEdge, createNode } from '@/domain/factories';
import { useEditorStore } from '@/store/editorStore';

describe('editorStore.reverseEdge', () => {
  beforeEach(() => useEditorStore.getState().reset());

  it('inverte origem/destino e a ordem dos waypoints', () => {
    const a = createNode('api-rest', { x: 0, y: 0 });
    const b = createNode('api-rest', { x: 400, y: 0 });
    const edge = createEdge(a.id, b.id, 'http', { waypoints: [{ x: 1, y: 1 }, { x: 2, y: 2 }] });
    useEditorStore.getState().load({ ...createDiagram({ projectId: 'p', name: 'd', nodes: [a, b], edges: [edge] }) });

    useEditorStore.getState().reverseEdge(edge.id);

    const [e] = useEditorStore.getState().edges;
    expect(e.source).toBe(b.id);
    expect(e.target).toBe(a.id);
    expect(e.data?.waypoints).toEqual([{ x: 2, y: 2 }, { x: 1, y: 1 }]);
  });
});
