"use client";

import { NdaFormData } from "@/lib/types";

interface NdaFormProps {
  data: NdaFormData;
  onChange: (data: NdaFormData) => void;
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );
}

export default function NdaForm({ data, onChange }: NdaFormProps) {
  function update(field: keyof NdaFormData, value: string) {
    onChange({ ...data, [field]: value });
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Party A (Disclosing/Receiving)
        </h3>
        <div className="space-y-3">
          <Field
            label="Full Name"
            value={data.party1Name}
            onChange={(v) => update("party1Name", v)}
            placeholder="e.g. Jane Smith"
          />
          <Field
            label="Company"
            value={data.party1Company}
            onChange={(v) => update("party1Company", v)}
            placeholder="e.g. Acme Ltd"
          />
          <Field
            label="Address"
            value={data.party1Address}
            onChange={(v) => update("party1Address", v)}
            placeholder="e.g. 123 High Street, London, EC1A 1BB"
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Party B (Disclosing/Receiving)
        </h3>
        <div className="space-y-3">
          <Field
            label="Full Name"
            value={data.party2Name}
            onChange={(v) => update("party2Name", v)}
            placeholder="e.g. John Doe"
          />
          <Field
            label="Company"
            value={data.party2Company}
            onChange={(v) => update("party2Company", v)}
            placeholder="e.g. Widget Corp"
          />
          <Field
            label="Address"
            value={data.party2Address}
            onChange={(v) => update("party2Address", v)}
            placeholder="e.g. 456 Main Road, Manchester, M1 1AA"
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Agreement Details
        </h3>
        <div className="space-y-3">
          <Field
            label="Effective Date"
            value={data.effectiveDate}
            onChange={(v) => update("effectiveDate", v)}
            type="date"
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confidentiality Period (years)
            </label>
            <select
              value={data.confidentialityPeriod}
              onChange={(e) => update("confidentialityPeriod", e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="1">1 year</option>
              <option value="2">2 years</option>
              <option value="3">3 years</option>
              <option value="5">5 years</option>
            </select>
          </div>
          <Field
            label="Governing Law (Jurisdiction)"
            value={data.governingLaw}
            onChange={(v) => update("governingLaw", v)}
            placeholder="e.g. England and Wales"
          />
        </div>
      </div>
    </div>
  );
}
