"use client";

import { useState } from "react";

import DiamondLink from "@/components/ui/DiamondLink";
import DiamondButton from "@/components/ui/DiamondButton";

import { isValidText } from "@/utils/validation";
import { submitUserInfo } from "@/services/skinstric";

export default function TestingPage() {
  const [step, setStep] = useState(1);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading || step === 3) return;

    setError("");

    if (step === 1) {
      if (!isValidText(name)) {
        setError("Please enter a valid name.");
        return;
      }

      setStep(2);
      return;
    }

    if (step === 2) {
      if (!isValidText(location)) {
        setError("Please enter a valid location.");
        return;
      }

      try {
        setLoading(true);

        const userInfo = {
          name: name.trim(),
          location: location.trim(),
        };

        localStorage.setItem(
          "skinstric-user",
          JSON.stringify(userInfo)
        );

        const data = await submitUserInfo(
          userInfo.name,
          userInfo.location
        );

        console.log("Phase One response:", data);

        setStep(3);
      } catch (err) {
        console.error(err);

        setError(
          "Unable to save or submit your information. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }
  }

  function handleBack() {
    if (loading) return;

    setError("");
    setStep((previous) => previous - 1);
  }

  return (
    <main className="testing">
      <h2 className="testing__heading">
        TO START ANALYSIS
      </h2>

      <form
        className="testing__form"
        onSubmit={handleSubmit}
      >
        <div className="testing__center">
          <div
            className="testing__diamonds"
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </div>

          <div className="testing__content">
            {step === 1 && (
              <>
                <label
                  htmlFor="user-name"
                  className="testing__label"
                >
                  CLICK TO TYPE
                </label>

                <input
                  id="user-name"
                  className="testing__input"
                  type="text"
                  placeholder="Introduce Yourself"
                  aria-label="Your name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setError("");
                  }}
                  autoComplete="name"
                />
              </>
            )}

            {step === 2 && (
              <>
                <label
                  htmlFor="user-location"
                  className="testing__label"
                >
                  CLICK TO TYPE
                </label>

                <input
                  id="user-location"
                  className="testing__input"
                  type="text"
                  placeholder="Where are you from?"
                  aria-label="Your location"
                  value={location}
                  disabled={loading}
                  onChange={(event) => {
                    setLocation(event.target.value);
                    setError("");
                  }}
                  autoComplete="address-level2"
                />

                <p className="testing__notice">
                  Your name and location will be sent
                  to the analysis service.
                </p>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="testing__success">
                  Thank you!
                </h2>

                <p>Proceed to the next step.</p>
              </>
            )}

            {error && (
              <p
                className="testing__error"
                role="alert"
              >
                {error}
              </p>
            )}

            {loading && (
              <p
                className="testing__loading"
                role="status"
              >
                Submitting your information...
              </p>
            )}
          </div>
        </div>

        <div className="testing__navigation">
          {step === 1 ? (
            <DiamondLink
              href="/"
              label="BACK"
              direction="left"
            />
          ) : (
            <DiamondButton
              label="BACK"
              direction="left"
              onClick={handleBack}
              disabled={loading}
            />
          )}

          {step === 3 ? (
            <DiamondLink
              href="/result"
              label="PROCEED"
            />
          ) : (
            <DiamondButton
              type="submit"
              label={loading ? "SUBMITTING" : "PROCEED"}
              disabled={loading}
            />
          )}
        </div>
      </form>
    </main>
  );
}