import { useState } from 'react';
import Card from './Card';

export default function CopySummary() {
  const [copied, setCopied] = useState(false);

  const summaryText = `E-Government: IBM 1401 (1971), PCs (1982-85), CAN (1992), IT Policy & NITC (2000-01), HLCIT (2003).
Recent: Nagarik App, Telemedicine, UPI Payments, E-Gov Blueprint (2025), National ID.
Cyber Law: Electronic Transaction Act (ETA); cybercrimes include IP theft, fraud, and sextortion.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <Card>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">Quick Summary</h2>
        <div className="h-1 w-16 bg-gradient-to-r from-blue-900 to-blue-600 rounded-full mt-3"></div>
      </div>
      <pre className="bg-gradient-to-br from-blue-900 to-blue-800 text-blue-50 p-5 rounded-lg overflow-x-auto text-sm mb-4 whitespace-pre-wrap break-words font-mono leading-relaxed shadow-inner border border-blue-700">
        {summaryText}
      </pre>
      <button
        onClick={handleCopy}
        className="w-full bg-gradient-to-r from-blue-800 to-blue-900 text-white py-3 px-4 rounded-lg font-bold hover:from-blue-900 hover:to-blue-950 transition-all transform hover:scale-105 shadow-md flex items-center justify-center gap-2"
      >
        <span>{copied ? '✓ Copied!' : '📋 Copy to Clipboard'}</span>
      </button>
    </Card>
  );
}
