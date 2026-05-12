"use client";

import { useTransition } from "react";
import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileText, Pencil, ArrowLeft, Loader2 } from "lucide-react";

type PostFormProps = {
  action: (formData: FormData) => void;
  initialData?: {
    title?: string;
    description?: string;
  };
  submitLabel?: string;
};

export default function PostForm({action,initialData,submitLabel = "Submit Post"}: PostFormProps) {
  const [isPending, startTransition] = useTransition();
  const isEditing = !!initialData?.title;

  const handleSubmit = (formData: FormData) => {
    startTransition(() => {
      action(formData);
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 py-8 px-4 sm:px-6 lg:px-8">
      {/* Decorative background elements */}
      {/* <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20"></div>
      </div> */}

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          {/* <div className="flex items-center gap-2 mb-4">
            {isEditing ? (
              <Pencil className="h-8 w-8 text-primary" />
            ) : (
              <FileText className="h-8 w-8 text-primary" />
            )}
            {/*  */}
          {/* </div>  */}
          {/* <p className="text-muted-foreground text-lg">
            {isEditing 
              ? "Update your story and share it with the world" 
              : "Share your thoughts and ideas with everyone"}
          </p> */}
        </div>

        {/* Form Card */}
        <Card className="shadow-2xl border bg-white/90 dark:bg-black/90 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-black/80 p-6 sm:p-8">
          <form action={handleSubmit} className="space-y-7">
            
            {/* Title Field */}
            <div className="space-y-3">
              <label htmlFor="title" className="block text-sm font-semibold text-foreground">
                📝 Title
              </label>
              <Input
                id="title"
                name="title"
                placeholder="Enter an engaging title..."
                defaultValue={initialData?.title || ""}
                required
                disabled={isPending}
                className="h-12 bg-accent/50 border-border/50 hover:border-border transition-colors focus:bg-accent/70 text-base"
              />
              <p className="text-xs text-muted-foreground">Make it compelling and descriptive</p>
            </div>

            {/* Description Field */}
            <div className="space-y-3">
              <label htmlFor="description" className="block text-sm font-semibold text-foreground">
                ✍️ Content
              </label>
              <Textarea
                id="description"
                name="description"
                placeholder="Write your story here... Share your ideas, experiences, and thoughts in detail."
                defaultValue={initialData?.description || ""}
                required
                disabled={isPending}
                rows={10}
                className="bg-accent/50 border-border/50 hover:border-border transition-colors focus:bg-accent/70 text-base resize-none"
              />
              <p className="text-xs text-muted-foreground">Minimum 10 characters recommended</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6">
              <Button
                type="submit"
                disabled={isPending}
                className="flex-1 h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  submitLabel
                )}
              </Button>

              <Button 
                type="button" 
                variant="outline" 
                asChild
                className="h-12 px-6 hover:bg-accent/50 transition-colors"
              >
                <Link href="/" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Link>
              </Button>
            </div>
          </form>
        </Card>

        {/* Info Section */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white/50 dark:bg-black/50 backdrop-blur rounded-lg p-4 border border-border/50">
            <div className="text-2xl mb-2">💡</div>
            <p className="text-sm text-muted-foreground">Be clear and specific with your message</p>
          </div>
          <div className="bg-white/50 dark:bg-black/50 backdrop-blur rounded-lg p-4 border border-border/50">
            <div className="text-2xl mb-2">🎨</div>
            <p className="text-sm text-muted-foreground">Format and organize your content well</p>
          </div>
          <div className="bg-white/50 dark:bg-black/50 backdrop-blur rounded-lg p-4 border border-border/50">
            <div className="text-2xl mb-2">✨</div>
            <p className="text-sm text-muted-foreground">Proofread before publishing</p>
          </div>
        </div>
      </div>
    </div>
  );
}