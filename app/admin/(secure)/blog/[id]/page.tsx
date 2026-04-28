import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PostEditor from "@/components/admin/PostEditor";
import { getBlogPostById } from "@/lib/blog";

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getBlogPostById(Number(id));
  if (!post) notFound();

  return (
    <div>
      <Link
        href="/admin/blog"
        className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 text-sm mb-4"
      >
        <ArrowLeft size={14} /> Back to blog
      </Link>
      <h1 className="text-2xl font-bold text-white mb-1">Edit post</h1>
      <p className="text-zinc-500 text-sm mb-6 font-mono">{post.slug}</p>
      <PostEditor initial={post} postId={post.id} />
    </div>
  );
}
