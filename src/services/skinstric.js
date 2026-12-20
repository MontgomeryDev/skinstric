const BASE_URL =
  "https://us-central1-api-skinstric-ai.cloudfunctions.net";

export async function submitUserInfo(name, location) {
  const response = await fetch(
    `${BASE_URL}/skinstricPhaseOne`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        location,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(
      "Unable to submit your information."
    );
  }

  return await response.json();
}

export async function analyzeImage(image) {
  const response = await fetch(
    `${BASE_URL}/skinstricPhaseTwo`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Unable to analyze image.");
  }

  const result = await response.json();

  if (
    !result.data ||
    !result.data.race ||
    !result.data.age ||
    !result.data.gender
  ) {
    throw new Error("Invalid analysis response.");
  }

  return result.data;
}