"use client";

import React from "react";
import Link from "next/link";

interface LegalConsentCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  required?: boolean;
}

export function LegalConsentCheckbox({
  checked,
  onChange,
  required = true,
}: LegalConsentCheckboxProps) {
  return (
    <div className="flex items-start gap-2.5 my-3">
      <input
        type="checkbox"
        id="legal-terms-consent"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        required={required}
        className="mt-1 h-4 w-4 rounded border-neutral-700 bg-neutral-900 text-emerald-500 focus:ring-emerald-400"
      />
      <label htmlFor="legal-terms-consent" className="text-xs text-neutral-400 leading-normal">
        I have read and agree to the{" "}
        <Link href="/terms" target="_blank" className="text-emerald-400 underline hover:text-emerald-300">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link href="/privacy" target="_blank" className="text-emerald-400 underline hover:text-emerald-300">
          Privacy Policy
        </Link>
        {" "}(Kenya DPA 2019 compliant).
      </label>
    </div>
  );
}
