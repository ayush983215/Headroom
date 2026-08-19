"use client";

import { Twitter, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative py-12 border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo and copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <span className="text-xl font-bold text-gradient-cyan">Headroom</span>
            <span className="text-muted-foreground text-sm">
              Built with{" "}
              <Heart className="w-4 h-4 inline text-destructive fill-destructive" />{" "}
              for engineers who care about their wellbeing
            </span>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:hello@headroom.app"
              className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]"
              aria-label="Email us"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com/headroomapp"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]"
              aria-label="Follow us on Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/company/headroomapp"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]"
              aria-label="Follow us on LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Bottom text */}
        <div className="mt-8 pt-8 border-t border-border/30 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Headroom. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
