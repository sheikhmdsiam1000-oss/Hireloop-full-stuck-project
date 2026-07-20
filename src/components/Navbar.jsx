"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { useSession, signOut } from "../lib/auth-client";


export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();
  console.log("Session data in Navbar:", session, "Is pending:", isPending)
  const user = session?.user;


  const handleSignOut = async () => {
    await signOut();
  }

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-gray-700 bg-gray-900/80 backdrop-blur-lg">
      <header className="flex h-16 items-center justify-between px-6">
        {/* Left side: Logo */}
        <div className="flex items-center gap-4">
          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
          <div className="flex items-center text-white font-bold text-3xl">
            {/* এখানে চাইলে icon বসাতে পারো */}
            <span className="mr-2">🔥</span> Hire Loop
          </div>
        </div>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-6 text-white">
          <li>
            <Link
              href="/jobs"
              className="px-3 py-1 rounded border bg-transparent hover:bg-gray-400"
            >
              Browse Jobs
            </Link>
          </li>
          <li>
            <Link
              href="/company"
              className="px-3 py-1 rounded border bg-transparent hover:bg-gray-400"
            >
              Company
            </Link>
          </li>
          <li>
            <Link
              href="/pricing"
              className="px-3 py-1 rounded border bg-transparent hover:bg-gray-400"
            >
              Pricing
            </Link>
          </li>

          {/* Divider */}
          <span className="h-6 w-px bg-gray-500 mx-2"></span>

          <li>
            {
              user ?
                <>
                  Hi, {user.name}!
                  <Button onClick={handleSignOut}
                    variant="ghost">SignOut</Button>
                </>
                :
                <Link href="/auth/signin" className="text-blue-500 font-semibold">
                  Sign In
                </Link>}
          </li>
          <li>
            <Link
              href="/signup"
              className="px-5 py-3 rounded bg-white text-black font-semibold hover:bg-blue-400"
            >
              Get Started
            </Link>
          </li>
        </ul>
      </header>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-700 md:hidden">
          <ul className="flex flex-col gap-2 p-4 text-white">
            <li>
              <Link
                href="/jobs"
                className="block px-3 py-2 rounded border-2 border-white bg-transparent hover:bg-gray-400"
              >
                Browse Jobs
              </Link>
            </li>
            <li>
              <Link
                href="/company"
                className="block px-3 py-2 rounded border-2 border-white bg-transparent hover:bg-gray-400"
              >
                Company
              </Link>
            </li>
            <li>
              <Link
                href="/pricing"
                className="block px-3 py-2 rounded border-2 border-white bg-transparent hover:bg-gray-400"
              >
                Pricing
              </Link>
            </li>

            {/* Divider */}
            <span className="h-px w-full bg-gray-500 my-2"></span>

            <li>

              <Link href="/auth/signin" className="block text-blue-500 font-semibold">
                Sign In
              </Link>
            </li>
            <li>
              <Link
                href="/signup"
                className="block px-3 py-2 rounded bg-blue-200 text-black font-semibold hover:bg-blue-400"
              >
                Get Started
              </Link>

            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
