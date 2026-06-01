"use client";

import { auth } from "@/firebase/firebase";

export default function TestPage() {
  console.log(auth);

  return (
    <div>
      Firebase Connected
    </div>
  );
}