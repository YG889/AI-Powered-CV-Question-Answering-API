"use client";

import { useState } from "react";
import { UploadResponse } from "@/lib/api";
import UploadScreen from "@/components/UploadScreen";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const [uploadData, setUploadData] = useState<UploadResponse | null>(null);

  const handleUploadComplete = (data: UploadResponse) => {
    setUploadData(data);
  };

  const handleReset = () => {
    setUploadData(null);
  };

  if (!uploadData) {
    return <UploadScreen onUploadComplete={handleUploadComplete} />;
  }

  return <Dashboard uploadData={uploadData} onReset={handleReset} />;
}
