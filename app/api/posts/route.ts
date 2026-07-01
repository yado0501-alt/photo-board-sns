import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { saveImage, UploadError } from "@/lib/upload";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const authorName = String(formData.get("authorName") ?? "").trim() || "名無しさん";
    const image = formData.get("image");

    if (!title) {
      return NextResponse.json({ error: "タイトルを入力してください" }, { status: 400 });
    }
    if (!(image instanceof File) || image.size === 0) {
      return NextResponse.json({ error: "画像を選択してください" }, { status: 400 });
    }

    const imagePath = await saveImage(image);

    const post = await prisma.post.create({
      data: { title, description, authorName, imagePath },
    });

    return NextResponse.json({ id: post.id }, { status: 201 });
  } catch (err) {
    if (err instanceof UploadError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error(err);
    return NextResponse.json({ error: "投稿に失敗しました" }, { status: 500 });
  }
}
