"use client";

import { NdaFormData } from "@/lib/types";
import { generateNdaSections, or } from "@/lib/nda-template";

interface NdaPreviewProps {
  data: NdaFormData;
}

function SignatureBlock({
  label,
  name,
  company,
}: {
  label: string;
  name: string;
  company: string;
}) {
  return (
    <div className="mt-6">
      <p className="font-semibold mb-4">{label}</p>
      <div className="space-y-3">
        <div className="border-b border-gray-400 w-64 pb-1">
          <span className="text-xs text-gray-500">Signature</span>
        </div>
        <p className="text-sm">
          <span className="text-gray-500">Name: </span>
          {name}
        </p>
        <p className="text-sm">
          <span className="text-gray-500">Title: </span>
          ____________________
        </p>
        <p className="text-sm">
          <span className="text-gray-500">Company: </span>
          {company}
        </p>
        <p className="text-sm">
          <span className="text-gray-500">Date: </span>
          ____________________
        </p>
      </div>
    </div>
  );
}

export default function NdaPreview({ data }: NdaPreviewProps) {
  const sections = generateNdaSections(data);

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 max-w-3xl mx-auto font-serif">
      <h1 className="text-2xl font-bold text-center mb-2">
        MUTUAL NON-DISCLOSURE AGREEMENT
      </h1>
      <hr className="mb-6 border-gray-300" />

      <div className="space-y-4 text-sm leading-relaxed text-gray-800">
        {sections.map((section, i) => (
          <div key={i}>
            {section.title && (
              <h2 className="font-bold text-base mt-6 mb-1">{section.title}</h2>
            )}
            <p>{section.content}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-8 mt-8 pt-6 border-t border-gray-300">
        <SignatureBlock
          label="Party A"
          name={or(data.party1Name, "[PARTY 1 NAME]")}
          company={or(data.party1Company, "[PARTY 1 COMPANY]")}
        />
        <SignatureBlock
          label="Party B"
          name={or(data.party2Name, "[PARTY 2 NAME]")}
          company={or(data.party2Company, "[PARTY 2 COMPANY]")}
        />
      </div>
    </div>
  );
}
