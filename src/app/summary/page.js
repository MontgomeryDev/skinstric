"use client";

import { useState } from "react";

import DiamondLink from "@/components/ui/DiamondLink";
import ConfidenceRing from "@/components/analysis/ConfidenceRing";
import CategorySidebar from "@/components/analysis/CategorySidebar";
import ScoreList from "@/components/analysis/ScoreList";

import useAnalysisResults from "@/hooks/useAnalysisResults";

import {
  CATEGORIES,
  sortScores,
  formatLabel,
} from "@/utils/analysis";

export default function SummaryPage() {
  const { results, loading } = useAnalysisResults();

  const [activeCategory, setActiveCategory] =
    useState("race");

  const [selectedValues, setSelectedValues] =
    useState({});

  if (loading) {
    return <p role="status">Loading results...</p>;
  }

  if (!results) {
    return (
      <main className="analysis-select">
        <h2>No analysis results found.</h2>

        <DiamondLink
          href="/result"
          label="UPLOAD AN IMAGE"
        />
      </main>
    );
  }

  const categoryLabel = CATEGORIES.find(
    (category) => category.id === activeCategory
  )?.label;

  const scores = sortScores(
    results[activeCategory]
  );

  const selectedLabel =
    selectedValues[activeCategory] ||
    scores[0]?.label;

  const selectedItem = scores.find(
    (item) => item.label === selectedLabel
  );

  function handleSelect(label) {
    setSelectedValues((previous) => ({
      ...previous,
      [activeCategory]: label,
    }));
  }

  return (
    <main className="demographics">
      <div className="demographics__heading">
        <p>A.I. ANALYSIS</p>

        <h1>DEMOGRAPHICS</h1>

        <p>SIMULATED DEMOGRAPHIC RESULTS</p>
      </div>

      <div className="demographics__dashboard">
        <CategorySidebar
          results={results}
          activeCategory={activeCategory}
          selectedValues={selectedValues}
          onCategoryChange={setActiveCategory}
        />

        <div className="demographics__main">
          <h2>
            {formatLabel(selectedLabel)}
          </h2>

          <div className="demographics__confidence">
            <ConfidenceRing
              score={selectedItem?.score ?? 0}
            />
          </div>
        </div>

        <ScoreList
          category={categoryLabel}
          scores={scores}
          selectedLabel={selectedLabel}
          onSelect={handleSelect}
        />
      </div>

      <p className="demographics__notice">
        These scores are randomized demo values, not
        actual facial predictions. Select the
        appropriate attribute to correct your profile.
      </p>

      <div className="testing__navigation">
        <DiamondLink
          href="/select"
          label="BACK"
          direction="left"
        />

        <DiamondLink
          href="/"
          label="HOME"
        />
      </div>
    </main>
  );
}