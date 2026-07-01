"use client";

import { useState } from "react";
import type { CommentNode } from "@/lib/commentTree";
import CommentForm from "./CommentForm";

function formatDate(d: Date | string) {
  return new Intl.DateTimeFormat("ja-JP", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(d));
}

export default function CommentItem({ postId, comment }: { postId: string; comment: CommentNode }) {
  const [replying, setReplying] = useState(false);

  return (
    <div className="comment">
      <div className="comment-body">
        <div className="comment-meta">
          <strong>{comment.authorName}</strong> ・ {formatDate(comment.createdAt)}
        </div>
        {comment.body && <div className="comment-text">{comment.body}</div>}
        {comment.imagePath && (
          <img src={comment.imagePath} alt="コメント画像" className="comment-image" />
        )}
        <div className="comment-actions">
          <button type="button" className="link-btn" onClick={() => setReplying((v) => !v)}>
            {replying ? "閉じる" : "返信する"}
          </button>
        </div>
        {replying && (
          <div className="reply-form-wrap">
            <CommentForm
              postId={postId}
              parentId={comment.id}
              onDone={() => setReplying(false)}
              autoFocus
            />
          </div>
        )}
      </div>
      {comment.replies.length > 0 && (
        <div className="replies">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} postId={postId} comment={reply} />
          ))}
        </div>
      )}
    </div>
  );
}
