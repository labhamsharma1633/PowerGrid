import { useState } from "react";
import { submitTelemetry } from "../services/telemetryService";

export const useTelemetrySubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submit = async (payload) => {
    setIsSubmitting(true);
    setError("");

    try {
      const result = await submitTelemetry(payload);
      return result;
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    } finally {
      setIsSubmitting(false);
    }
  };

  return { submit, isSubmitting, error, setError };
};
