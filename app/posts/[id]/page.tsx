import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { buildCommentTree, countComments } from "@/lib/commentTree";
import CommentItem from "@/components/CommentItem";
import CommentForm from "@/components/CommentForm";

export const dynamic = "force-dynamic";

function formatDate(d: Date) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export default async function PostDetailPage({ params }: { params: { id: string } }) {
  const post = await prisma.post.findUnique({ where: { id: params.id } });
  if (!post) notFound();

  const comments = await prisma.comment.findMany({
    where: { postId: post.id },
    orderBy: { createdAt: "asc" },
  });
  const tree = buildCommentTree(comments);
  const total = countComments(tree);

  return (
    <div>
      <Link href="/" className="back-link">
        ← 一覧に戻る
      </Link>
      <div className="card post-card">
        <img src={post.imagePath} alt={post.title} className="post-image" />
        <div className="card-body">
          <p className="post-title">{post.title}</p>
          <p className="post-meta">
            {post.authorName} ・ {formatDate(post.createdAt)}
          </p>
          <p className="post-desc">{post.description}</p>
        </div>
      </div>

      <div className="comments-section">
        <h2>コメント（{total}）</h2>
        <div className="card">
          <div className="card-body">
            <CommentForm postId={post.id} />
          </div>
        </div>

        {tree.map((comment) => (
          <CommentItem key={comment.id} postId={post.id} comment={comment} />
        ))}
      </div>
    </div>
  );
}
