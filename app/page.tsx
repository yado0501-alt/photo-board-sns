import Link from "next/link";
import { prisma } from "@/lib/prisma";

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

export default async function HomePage() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { comments: true } } },
  });

  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <p>まだ投稿がありません。</p>
        <Link href="/posts/new" className="btn">
          最初の投稿をする
        </Link>
      </div>
    );
  }

  return (
    <div>
      {posts.map((post) => (
        <Link key={post.id} href={`/posts/${post.id}`}>
          <div className="card post-card">
            <img src={post.imagePath} alt={post.title} className="post-image" />
            <div className="card-body">
              <p className="post-title">{post.title}</p>
              <p className="post-meta">
                {post.authorName} ・ {formatDate(post.createdAt)} ・ 💬 {post._count.comments}
              </p>
              <p className="post-desc">{post.description}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
