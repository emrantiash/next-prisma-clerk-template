"use client"
import { useState,useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
// import { syncCurrentUser } from "@/lib/sync-user";
import { Pencil,SquarePen } from "lucide-react";
import Link from "next/link";



type Post = {
  id: number;
  title: string;
  content: string | null;
  published: boolean;
  createdAt : Date;
  author: {
    id: string;
    name: string | null;
    role : string
    
  };
};

type Role ={
  role : string
}

// const posts: Post[] = [
//   { id: 1, title: "First Post", published: true, date: "2026-04-10" },
//   { id: 2, title: "Next.js Tips", published: false, date: "2026-04-12" },
//   { id: 3, title: "Prisma Guide", published: true, date: "2026-04-15" },
// ];

export default   function PostTable() {
  
  const [role, setRole] = useState<string | null>(null);

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    const fetchPosts = async () => {
      try {
        const res = await fetch("/api/isadmin");
        const data = await res.json();
        setRole(data.role)
      } catch (error) {
        console.error("Failed to fetch user", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();

  },[])

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("/api/posts");
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error("Failed to fetch posts", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  console.log(role)

  if (loading) return <p>Loading...</p>;
  return (
    <div className="flex justify-center p-6">
      <Card className="w-full max-w-4xl shadow-xl rounded-2xl border">
        
        <CardHeader>
          <CardTitle className="text-xl font-semibold">
            Posts Dashboard
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Content</TableHead>
                <TableHead>Date</TableHead>
                {
                  role == 'admin' &&
                  <>
                  <TableHead>Status</TableHead>
                  <TableHead>Update</TableHead>
                  </>
                  
                }
                
              </TableRow>
            </TableHeader>

            <TableBody>
              {posts.map((post) => (
                <TableRow
                  key={post.id}
                  className="hover:bg-gray-100 transition"
                >
                  <TableCell>{post.id}</TableCell>

                  <TableCell className="font-medium">
                    {post.title}
                  </TableCell>
                  <TableCell className="font-medium">
                    {post.content?.slice(0, 20) + "..."}
                  </TableCell>

                  {/* <TableCell>
                    { post.author.role === 'admin' &&
                      <Badge className="bg-green-500 hover:bg-green-600">
                        YES
                      </Badge>
                      
}
                  </TableCell> */}

                  <TableCell className="text-gray-600">
                    {new Date(post.createdAt).toISOString().split("T")[0]}
                  </TableCell>
                  {
                     role === 'admin' && 
                     <TableCell className={ post.published ?  "text-amber-500" : "text-red-800"}>
                    { post.published ? "Published" : "Pending"}

                      </TableCell>
                  }
                  {
                     role === 'admin' &&
                     <TableCell className="text-green-600 font-mono">
                      <Link href={`/posts/${post.id}`}> <SquarePen /> </Link>
                        
                      {/* <SquarePen /> */}
                      
                      

                      </TableCell>
                  }
                  
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
