import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { saveImage, UploadError } from "@/lib/upload";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const postId = String(formData.get("postId") ?? "");
    const parentIdRaw = formData.get("parentId");
    const parentId = parentIdRaw ? String(parentIdRaw) : null;
    const body = String(formData.get("body") ?? "").trim();
    const authorName = String(formData.get("authorName") ?? "").trim() || "名無しさん";
    const image = formData.get("image");

    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (!post) {
      return NextResponse.json({ error: "投稿が見つかりません" }, { status: 404 });
    }

    if (parentId) {
      const parent = await prisma.comment.findUnique({ where: { id: parentId } });
      if (!parent || parent.postId !== postId) {
        return NextResponse.json({ error: "返信先のコメントが見つかりません" }, { status: 400 });
      }
    }

    const hasImage = image instanceof File && image.size > 0;
    if (!body && !hasImage) {
      return NextResponse.json({ error: "コメント本文か画像のどちらかを入力してください" }, { status: 400 });
    }

    const imagePath = hasImage ? await saveImage(image as File) : null;

    const comment = await prisma.comment.create({
      data: { postId, parentId, body, authorName, imagePath },
    });

    return NextResponse.json({ id: comment.id }, { status: 201 });
  } catch (err) {
    if (err instanceof UploadError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error(err);
    return NextResponse.json({ error: "コメントの投稿に失敗しました" }, { status: 500 });
  }
}
