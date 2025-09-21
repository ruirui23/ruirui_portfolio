// app/page.tsx
import Link from "next/link";
import { client } from "../libs/client";

// 型定義
type Blog = {
  id: string;
  title: string;
  content?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  revisedAt: string;
};

// データ取得関数
async function getBlogs() {
  const data = await client.get({ 
    endpoint: "blog"  // あなたのAPIエンドポイント名に変更
  });
  return data;
}

export default async function Home() {
  const data = await getBlogs();
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">ブログ一覧</h1>
      <ul className="space-y-4">
        {data.contents.map((blog: Blog) => (
          <li key={blog.id} className="border-b pb-4">
            <Link 
              href={`/blog/${blog.id}`}
              className="text-xl text-blue-600 hover:text-blue-800 transition-colors"
            >
              {blog.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}