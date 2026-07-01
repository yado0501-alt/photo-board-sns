export type CommentRow = {
  id: string;
  postId: string;
  parentId: string | null;
  body: string;
  imagePath: string | null;
  authorName: string;
  createdAt: Date;
};

export type CommentNode = CommentRow & { replies: CommentNode[] };

export function buildCommentTree(rows: CommentRow[]): CommentNode[] {
  const nodeById = new Map<string, CommentNode>();
  rows.forEach((row) => nodeById.set(row.id, { ...row, replies: [] }));

  const roots: CommentNode[] = [];
  rows.forEach((row) => {
    const node = nodeById.get(row.id)!;
    if (row.parentId && nodeById.has(row.parentId)) {
      nodeById.get(row.parentId)!.replies.push(node);
    } else {
      roots.push(node);
    }
  });

  return roots;
}

export function countComments(nodes: CommentNode[]): number {
  return nodes.reduce((sum, n) => sum + 1 + countComments(n.replies), 0);
}
