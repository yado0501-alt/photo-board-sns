"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function CommentForm({
  postId,
  parentId,
  onDone,
  autoFocus,
}: {
  postId: string;
  parentId?: string;
  onDone?: () => void;
  autoFocus?: boolean;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setPreviewUrl(file ? URL.createObjectURL(file) : null);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      formData.set("postId", postId);
      if (parentId) formData.set("parentId", parentId);

      const res = await fetch("/api/comments", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "コメントの投稿に失敗しました");
        setSubmitting(false);
        return;
      }
      formRef.current?.reset();
      setPreviewUrl(null);
      setSubmitting(false);
      router.refresh();
      onDone?.();
    } catch {
      setError("通信エラーが発生しました");
      setSubmitting(false);
    }
  }

  return (
    <form className="stack" ref={formRef} onSubmit={handleSubmit}>
      <div className="field">
        <label>ニックネーム</label>
        <input type="text" name="authorName" placeholder="名無しさん" autoFocus={autoFocus} />
      </div>
      <div className="field">
        <label>{parentId ? "返信" : "コメント"}</label>
        <textarea name="body" rows={2} />
      </div>
      <div className="field">
        <label>画像（任意）</label>
        <input
          type="file"
          name="image"
          accept="image/png,image/jpeg,image/gif,image/webp"
          onChange={handleFileChange}
        />
        {previewUrl && (
          <div className="image-preview">
            <img src={previewUrl} alt="プレビュー" />
          </div>
        )}
      </div>
      {error && <p className="error-text">{error}</p>}
      <div>
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? "送信中…" : parentId ? "返信する" : "コメントする"}
        </button>
        {parentId && onDone && (
          <button
            type="button"
            className="btn secondary"
            style={{ marginLeft: 8 }}
            onClick={onDone}
          >
            キャンセル
          </button>
        )}
      </div>
    </form>
  );
}
