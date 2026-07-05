"use client";

import { useRouter } from "next/navigation";
import FileUploader from "@/components/FileUploader";

export default function ResumeUploader() {
  const router = useRouter();

  async function handleUploaded(url: string) {
    await fetch("/api/resume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileUrl: url }),
    });
    router.refresh();
  }

  return (
    <FileUploader
      label="Upload new resume (PDF)"
      accept="application/pdf"
      onUploaded={handleUploaded}
    />
  );
}
