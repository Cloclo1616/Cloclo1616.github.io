import { useState } from "react";

type ImageWithFallbackProps = {
  src: string;
  alt?: string;
  className?: string;
};

export function ImageWithFallback({
  src,
  alt = "",
  className = "",
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={className}
        style={{
          backgroundColor: "#e5e7eb",
          color: "#374151",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Image indisponible
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
