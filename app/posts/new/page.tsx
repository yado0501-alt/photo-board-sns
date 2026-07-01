"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch("/api/posts", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "投稿に失敗しました");
        setSubmitting(false);
        return;
      }
      router.push(`/posts/${data.id}`);
      router.refresh();
    } catch (err) {
      setError("通信エラーが発生しました");
      setSubmitting(false);
    }
  }

  return (
    <div>
      <Link href="/" className="back-link">
        ← 一覧に戻る
      </Link>
      <div className="card">
        <div className="card-body">
          <h2 style={{ marginTop: 0 }}>新規投稿</h2>
          <form className="stack" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="authorName">ニックネーム</label>
              <input
                id="authorName"
                name="authorName"
                type="text"
                placeholder="名無しさん"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="title">タイトル *</label>
              <input
                id="title"
                name="title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="description">概要説明</label>
              <textarea
                id="description"
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="image">画像 *</label>
              <input
                id="image"
                name="image"
                type="file"
                accept="image/png,image/jpeg,image/gif,image/webp"
                required
                onChange={handleFileChange}
              />
              {previewUrl && (
                <div className="image-preview">
                  <img src={previewUrl} alt="プレビュー" />
                </div>
              )}
            </div>
            {error && <p className="error-text">{error}</p>}
            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? "投稿中…" : "投稿する"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
