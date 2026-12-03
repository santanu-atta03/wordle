const validationCache = new Map();

export function validateEnglishWord(word) {
  const normalizedWord = typeof word === "string" ? word.toLowerCase() : "";
  if (!/^[a-z]{5}$/.test(normalizedWord)) {
    return Promise.resolve(false);
  }

  const cachedResult = validationCache.get(normalizedWord);
  if (cachedResult) {
    return cachedResult;
  }

  const validationRequest = (async () => {
    const response = await fetch(
      `https://freedictionaryapi.com/api/v1/entries/en/${encodeURIComponent(normalizedWord)}`,
    );

    if (!response.ok) {
      throw new Error(`Dictionary request failed with status ${response.status}.`);
    }

    const data = await response.json();
    if (!data || !Array.isArray(data.entries)) {
      throw new Error("Dictionary response did not contain an entries array.");
    }

    return data.entries.length > 0;
  })();

  validationCache.set(normalizedWord, validationRequest);

  return validationRequest.catch((error) => {
    validationCache.delete(normalizedWord);
    throw error;
  });
}
