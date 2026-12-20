"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AiOutlineCamera } from "react-icons/ai";

import DiamondLink from "@/components/ui/DiamondLink";
import DiamondButton from "@/components/ui/DiamondButton";

import { analyzeImage } from "@/services/skinstric";

export default function CameraPage() {
  const router = useRouter();

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const requestIdRef = useRef(0);

  const [cameraActive, setCameraActive] =
    useState(false);

  const [cameraLoading, setCameraLoading] =
    useState(false);

  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });

      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }

  async function startCamera() {
    if (cameraLoading || loading) return;

    const requestId = ++requestIdRef.current;

    setError("");
    setPreview("");

    stopCamera();
    setCameraActive(false);

    try {
      setCameraLoading(true);

      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error(
          "Camera access is unavailable in this browser."
        );
      }

      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: {
              ideal: "user",
            },
          },
          audio: false,
        });

      // Stop a late camera response if the user left.
      if (requestId !== requestIdRef.current) {
        stream.getTracks().forEach((track) => {
          track.stop();
        });

        return;
      }

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;

        await videoRef.current.play();
      }

      if (requestId === requestIdRef.current) {
        setCameraActive(true);
      }
    } catch (err) {
      if (requestId !== requestIdRef.current) return;

      stopCamera();

      console.error(err);

      if (err.name === "NotAllowedError") {
        setError(
          "Camera permission was denied. Please allow camera access and try again."
        );
      } else if (err.name === "NotFoundError") {
        setError("No camera was found on this device.");
      } else if (err.name === "NotReadableError") {
        setError(
          "Your camera may be in use by another application."
        );
      } else {
        setError(
          err.message || "Unable to access your camera."
        );
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setCameraLoading(false);
      }
    }
  }

  function capturePhoto() {
    const video = videoRef.current;

    if (
      !cameraActive ||
      !video ||
      !video.videoWidth ||
      !video.videoHeight
    ) {
      setError("The camera is not ready yet.");
      return;
    }

    const canvas = document.createElement("canvas");

    const scale = Math.min(
      1,
      1280 / Math.max(
        video.videoWidth,
        video.videoHeight
      )
    );

    canvas.width = Math.round(
      video.videoWidth * scale
    );

    canvas.height = Math.round(
      video.videoHeight * scale
    );

    const context = canvas.getContext("2d");

    if (!context) {
      setError("Unable to capture the photograph.");
      return;
    }

    context.drawImage(
      video,
      0,
      0,
      canvas.width,
      canvas.height
    );

    const image = canvas.toDataURL(
      "image/jpeg",
      0.85
    );

    setPreview(image);
    setError("");

    stopCamera();
    setCameraActive(false);
  }

  async function handleAnalysis() {
    if (!preview || loading) return;

    try {
      setLoading(true);
      setError("");

      sessionStorage.removeItem(
        "skinstric-analysis"
      );

      const base64Image = preview.split(",")[1];

      const results = await analyzeImage(base64Image);

      console.log("Camera analysis:", results);

      sessionStorage.setItem(
        "skinstric-analysis",
        JSON.stringify(results)
      );

      router.push("/select");
    } catch (err) {
      console.error(err);

      setError(
        "Unable to analyze the photograph. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;

      if (streamRef.current) {
        streamRef.current
          .getTracks()
          .forEach((track) => track.stop());

        streamRef.current = null;
      }
    };
  }, []);

  return (
    <main className="camera-page">
      <h2 className="testing__heading">
        TO START ANALYSIS
      </h2>

      <div className="camera-page__center">
        <div className="camera-page__frame">

          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            hidden={
              !cameraActive && !cameraLoading
            }
            className="camera-page__video"
          />

          {preview ? (
            <img
              src={preview}
              className="camera-page__preview"
              alt="Captured image preview"
            />
          ) : !cameraActive && !cameraLoading ? (
            <div className="camera-page__placeholder">
              <AiOutlineCamera />

              <h3>ALLOW CAMERA ACCESS</h3>

              <p>
                Enable your camera to capture a photo.
              </p>
            </div>
          ) : null}

          {cameraLoading && (
            <div
              className="camera-page__status"
              role="status"
            >
              SETTING UP CAMERA...
            </div>
          )}
        </div>

        {error && (
          <p className="testing__error" role="alert">
            {error}
          </p>
        )}

        {!preview && (
          <div className="camera-page__instructions">
            <p>For the best image quality:</p>

            <div className="camera-page__tips">
              <span>NEUTRAL EXPRESSION</span>
              <span>FRONT FACING</span>
              <span>ADEQUATE LIGHTING</span>
            </div>
          </div>
        )}

        <div className="camera-page__controls">
          {!cameraActive && !preview && (
            <button
              type="button"
              className="camera-page__button"
              onClick={startCamera}
              disabled={cameraLoading}
            >
              {cameraLoading
                ? "OPENING CAMERA..."
                : "ALLOW CAMERA"}
            </button>
          )}

          {cameraActive && (
            <button
              type="button"
              className="camera-page__capture"
              onClick={capturePhoto}
              aria-label="Take photograph"
            >
              <AiOutlineCamera />
            </button>
          )}

          {preview && !loading && (
            <button
              type="button"
              className="camera-page__button"
              onClick={startCamera}
            >
              RETAKE PHOTO
            </button>
          )}
        </div>

        {preview && !loading && (
          <p className="testing__notice">
            Proceed to send this photograph to the
            demo analysis service. Results are simulated.
          </p>
        )}

        {loading && (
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
        )}
      </div>

      <div className="testing__navigation">
        {!loading && (
          <DiamondLink
            href="/result"
            label="BACK"
            direction="left"
          />
        )}

        {preview && !loading && (
          <DiamondButton
            label="PROCEED"
            onClick={handleAnalysis}
          />
        )}
      </div>
    </main>
  );
}