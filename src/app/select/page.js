"use client";

import Link from "next/link";

import DiamondLink from "@/components/ui/DiamondLink";
import useAnalysisResults from "@/hooks/useAnalysisResults";

export default function SelectPage() {
  const { results, loading } = useAnalysisResults();

  if (loading) {
    return <p role="status">Loading analysis...</p>;
  }

  if (!results) {
    return (
      <main className="analysis-select">
        <h2>No analysis found.</h2>

        <DiamondLink
          href="/result"
          label="UPLOAD AN IMAGE"
        />
      </main>
    );
  }

  return (
    <main className="analysis-select">
      <div className="analysis-select__heading">
        <p>A.I. ANALYSIS</p>

        <h1>Analysis results</h1>

        <p>
          Explore your simulated demographic results.
        </p>
      </div>

      <div className="analysis-select__center">
        <Link
          href="/summary"
          className="analysis-select__diamond"
        >
          <span>DEMOGRAPHICS</span>
        </Link>
      </div>

      <div className="testing__navigation">
        <DiamondLink
          href="/result"
          label="BACK"
          direction="left"
        />

        <DiamondLink
          href="/summary"
          label="SUMMARY"
        />
      </div>
    </main>
  );
}