"use client"
import React from "react";
import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";
import ThemeToggle from "./theme-toggle";
import Link from "next/link";
import { Home, Plus } from "lucide-react";
import { Button } from "./ui/button";

export default function Navbar() {
  const { isSignedIn, user, isLoaded } = useUser();
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-blue-500/20 bg-gradient-to-r from-blue-50/80 via-cyan-50/80 to-emerald-50/80 backdrop-blur supports-[backdrop-filter]:from-blue-50/60 supports-[backdrop-filter]:via-cyan-50/60 supports-[backdrop-filter]:to-emerald-50/60 dark:from-blue-950/80 dark:via-slate-950/80 dark:to-emerald-950/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo/Branding */}
        <Link href="/" className="flex items-center gap-2.5 mr-8 group">
          <div className="relative flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 via-cyan-400 to-emerald-400 shadow-lg shadow-blue-500/25 transition-all duration-300 group-hover:shadow-blue-500/40 group-hover:scale-105">
            <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Home className="h-5 w-5 text-white relative z-10 drop-shadow-sm" />
          </div>
          <span className="hidden sm:inline-block text-xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              MyBlog
            </span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            href="/"
            className="px-4 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200 flex items-center gap-2 group"
          >
            <Home className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span>Home</span>
          </Link>
          <Link
            href="/new"
            className="px-4 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200 flex items-center gap-2 group"
          >
            <Plus className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span>Create</span>
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 md:gap-4">
          <ThemeToggle />
          {isSignedIn ? (
            <UserButton />
          ) : (
            <SignInButton mode="modal">
              <Button size="sm" className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-200">
                Sign In
              </Button>
            </SignInButton>
          )}
        </div>
      </div>
    </nav>
  );
}
