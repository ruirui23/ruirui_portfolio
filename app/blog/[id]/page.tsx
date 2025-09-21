// app/blog/[id]/page.tsx
import { client } from "../../../libs/client";
import { notFound } from "next/navigation";
import DOMPurify from 'isomorphic-dompurify';
// @ts-ignore
import styles from './BlogDetail.module.scss'; 

type Blog = {
  id: string;
  title: string;
  body: string;
  publishedAt: string;
  updatedAt: string;
};

// 個別記事を取得
async function getBlogDetail(id: string) {
  try {
    const data = await client.get({
      endpoint: "blog",
      contentId: id,
    });
    return data;
  } catch (error) {
    notFound();
  }
}

// 静的パスの生成
export async function generateStaticParams() {
  const data = await client.get({ endpoint: "blog" });
  
  const paths = data.contents.map((content: Blog) => ({
    id: content.id,
  }));
  
  return paths;
}

// ページコンポーネント
export default async function BlogDetail({ 
  params 
}: { 
  params: Promise<{ id: string }>
}) {
  const { id } = await params;  // params を await
  const blog = await getBlogDetail(id);  // id を使用
  
  // HTMLをサニタイズ
  const sanitizedContent = DOMPurify.sanitize(blog.body);
  
  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
      <p className="text-gray-500 mb-8">
        {new Date(blog.publishedAt).toLocaleDateString('ja-JP')}
      </p>
      <div 
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: sanitizedContent }}
      />
    </main>
  );
}