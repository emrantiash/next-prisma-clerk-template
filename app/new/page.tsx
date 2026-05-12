"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import PostForm from "@/components/form";

async function submitFeedback(prevState: { success: boolean; error: string },formData: FormData) {
    // Show loading toast
    const loadingToast = toast.loading("Submitting your feedback...");
  
    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.get("title"),
          content: formData.get("description")
        }),
      });
  
      if (!response.ok) {
        throw new Error("Failed to create post");
      }
  
      // Dismiss loading toast and show success
      toast.dismiss(loadingToast);
      toast.success("Your feedback has been submitted successfully");
  
      return {
        success: true,
        error: "",
      };
    } catch (error) {
      console.error("Something went wrong. Please try again.", error);
      // Dismiss loading toast and show success
      toast.dismiss(loadingToast);
      toast.error("Something went wrong.");
      return {
        success: false,
        error: "Failed to submit feedback",
      };
    }
  }

export default function CreatePostForm() {
    const router = useRouter();
    const [state, action, isPending] = useActionState(submitFeedback, {success: false,error: ""});
  
    // Redirect on success
    useEffect(() => {
      if (state.success) {
        const timer = setTimeout(() => {
          router.push("/new");
          router.refresh();
        }, 1500); // Wait for toast to be visible
  
        return () => clearTimeout(timer);
      }
    }, [state.success, router]);

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-lg shadow-xl rounded-2xl">
        
        <CardHeader>
          {/* <CardTitle className="text-center text-xl">
            Create New Post
          </CardTitle> */}
        </CardHeader>

        <CardContent>
        <PostForm action={action} submitLabel="Create Post" />
        </CardContent>

      </Card>
    </div>
  );
}