"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

import {
  AiOutlineCamera,
  AiOutlinePicture,
} from "react-icons/ai";

import DiamondLink from "@/components/ui/DiamondLink";
import DiamondButton from "@/components/ui/DiamondButton";

import { fileToBase64 } from "@/utils/fileToBase64";
import { analyzeImage } from "@/services/skinstric";

export default function ResultPage() {
  const router = useRouter();
  const fileInputRef = useRef(null);

  const [preview, setPreview] = useState("");
  const [reading, setReading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    setError("");
    setPreview("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a JPG, PNG or WebP image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      return;
    }

    try {
      setReading(true);

      const base64 = await fileToBase64(file);

      setPreview(base64);
    } catch (err) {
      console.error(err);
      setError("Unable to read the selected image.");
    } finally {
      setReading(false);
    }
  }

  async function handleAnalysis() {
    if (!preview || loading || reading) return;

    try {
      setLoading(true);
      setError("");

      sessionStorage.removeItem("skinstric-analysis");

      // Remove the data URL prefix before sending.
      const base64Image = preview.split(",")[1];

      const results = await analyzeImage(base64Image);

      console.log("Analysis results:", results);

      sessionStorage.setItem(
        "skinstric-analysis",
        JSON.stringify(results)
      );

      router.push("/select");
    } catch (err) {
      console.error(err);

      setError(
        "Unable to analyze the image. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="image-selection">
      <h2 className="testing__heading">
        TO START ANALYSIS
      </h2>

      {preview && (
        <div className="image-selection__preview">
          <p>Preview</p>

          <img src={preview} alt="Selected image preview" />
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleImageUpload}
        disabled={reading || loading}
        hidden
      />

      <div className="image-selection__center">
        {loading ? (
          <div className="analysis-loading">
            <div
              className="testing__diamonds"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>

            <div
              className="analysis-loading__content"
              role="status"
            >
              <h3>PREPARING YOUR ANALYSIS...</h3>

              <div className="loading-dots">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        ) : (
          <div className="image-selection__options">
            <button
              type="button"
              className="image-selection__option"
              onClick={() => router.push("/camera")}
              disabled={reading || loading}
            >
              <div className="image-selection__diamond" />

              <div className="image-selection__icon">
                <AiOutlineCamera />
              </div>

              <span>TAKE A SELFIE</span>
            </button>

            <button
              type="button"
              className="image-selection__option"
              disabled={reading}
              onClick={() =>
                fileInputRef.current.click()
              }
            >
              <div className="image-selection__diamond" />

              <div className="image-selection__icon">
                <AiOutlinePicture />
              </div>

              <span>
                {reading
                  ? "READING IMAGE..."
                  : "UPLOAD FROM GALLERY"}
              </span>
            </button>
          </div>
        )}
      </div>

      <div className="image-selection__feedback">
        {error && (
          <p className="testing__error" role="alert">
            {error}
          </p>
        )}

        {preview && !loading && (
          <p className="testing__notice">
            Proceed to send the selected image to the
            demo analysis service. Results are simulated.
          </p>
        )}
      </div>

      <div className="testing__navigation">
        {!loading && (
          <DiamondLink
            href="/testing"
            label="BACK"
            direction="left"
          />
        )}

        {preview && !loading && (
          <DiamondButton
            label="PROCEED"
            onClick={handleAnalysis}
            disabled={reading}
          />
        )}
      </div>
    </main>
  );
}