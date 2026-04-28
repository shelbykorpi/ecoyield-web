import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PostEditor from "@/components/admin/PostEditor";

export default function NewBlogPostPage() {
  return (
    <div>
      <Link
        href="/admin/blog"
        className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100 text-sm mb-4"
      >
        <ArrowLeft size={14} /> Back to blog
      </Link>
      <h1 className="text-2xl font-bold text-white mb-6">New post</h1>
      <PostEditor initial={{}} />
    </div>
  );
}
