"use client";

import Link from "next/link";
import {
  LogoFacebook,
  LogoGithub,
  LogoLinkedin,
} from "@gravity-ui/icons"; // Gravity UI Icons

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-700">
      <div className="container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand + Social */}
        <div>
          <h2 className="flex items-center text-white font-bold text-2xl mb-6">
            {/* hireloop এর আগে icon */}
            <span className="mr-2">💼</span> Hiring <br /> Loop
          </h2>
          <p className="text-sm mb-6">
            The AI-native career platform. Built for people who take their work seriously.
          </p>
          <div className="flex gap-6">
            <Link href="#" aria-label="Facebook">
              <LogoFacebook className="w-6 h-6 hover:text-blue-500" />
            </Link>
            <Link href="#" aria-label="Github">
              <LogoGithub className="w-6 h-6 hover:text-gray-400" />
            </Link>
            <Link href="#" aria-label="LinkedIn">
              <LogoLinkedin className="w-6 h-6 hover:text-blue-700" />
            </Link>
          </div>
        </div>

        {/* Product */}
        <div>
          <h3 className="text-blue-400 font-bold text-lg mb-6">Product</h3>
          <ul className="space-y-3">
            <li><Link href="#">Job discovery</Link></li>
            <li><Link href="#">Worker AI</Link></li>
            <li><Link href="#">Companies</Link></li>
            <li><Link href="#">Salary data</Link></li>
          </ul>
        </div>

        {/* Navigations */}
        <div>
          <h3 className="text-blue-400 font-bold text-lg mb-6">Navigations</h3>
          <ul className="space-y-3">
            <li><Link href="#">Help center</Link></li>
            <li><Link href="#">Career library</Link></li>
            <li><Link href="#">Contact</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-blue-400 font-bold text-lg mb-6">Resources</h3>
          <ul className="space-y-3">
            <li><Link href="#">Brand Guideline</Link></li>
            <li><Link href="#">Newsroom</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 py-6 px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>Copyright 2024 — Programming Hero</p>
        <div className="flex gap-6 mt-3 md:mt-0">
          <Link href="#">Terms & Policy</Link>
          <Link href="#">Privacy Guideline</Link>
        </div>
      </div>
    </footer>
  );
}
