"use client";

import { useState, useCallback } from "react";
import { NdaFormData, defaultFormData } from "@/lib/types";
import NdaForm from "@/components/NdaForm";
import NdaPreview from "@/components/NdaPreview";
import NdaPdfDocument from "@/components/NdaPdfDocument";
import { pdf } from "@react-pdf/renderer";

export default function Home() {
  const [formData, setFormData] = useState<NdaFormData>(defaultFormData);
  const [downloading, setDownloading] = useState(false);

  const requiredFields: (keyof NdaFormData)[] = [
    "party1Name",
    "party1Company",
    "party2Name",
    "party2Company",
    "effectiveDate",
  ];
  const isFormComplete = requiredFields.every(
    (f) => formData[f].trim() !== ""
  );

  const handleDownload = useCallback(async () => {
    setDownloading(true);
    try {
      const blob = await pdf(<NdaPdfDocument data={formData} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Mutual_NDA.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  }, [formData]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Mutual NDA Creator
            </h1>
            <p className="text-sm text-gray-500">
              Fill in the details below to generate your Mutual Non-Disclosure
              Agreement
            </p>
          </div>
          <button
            onClick={handleDownload}
            disabled={downloading || !isFormComplete}
            title={!isFormComplete ? "Please fill in all required fields" : undefined}
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {downloading ? (
              <>
                <svg
                  className="animate-spin h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                  />
                </svg>
                Download PDF
              </>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Agreement Details
              </h2>
              <NdaForm data={formData} onChange={setFormData} />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Document Preview
            </h2>
            <NdaPreview data={formData} />
          </div>
        </div>
      </main>
    </div>
  );
}
