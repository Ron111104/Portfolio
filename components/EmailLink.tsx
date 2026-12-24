"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

// mailto: silently does nothing on computers with no mail app set up, so
// desktops open a Gmail draft. Phones always have a mail app, so they use it.
export default function EmailLink({ children, className }: { children: React.ReactNode; className?: string }) {
  const [phone, setPhone] = useState(false);
  useEffect(() => setPhone(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)), []);

  return phone ? (
    <a href={`mailto:${profile.email}`} className={className}>
      {children}
    </a>
  ) : (
    <a href={gmail} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
