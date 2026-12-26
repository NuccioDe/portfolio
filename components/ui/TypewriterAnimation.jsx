import { useEffect, useState } from "react";

export const TypewriterAnimation = ({ texts, speed = 100, deleteSpeed = 50, pauseDuration = 2000 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = texts[currentTextIndex];
    const isFinished = currentText === currentFullText;

    if (!isDeleting && isFinished) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && currentText.length === 0) {
      setIsDeleting(false);
      setCurrentTextIndex((previous) => (previous + 1) % texts.length);
      return undefined;
    }

    const timeout = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? currentFullText.substring(0, currentText.length - 1)
          : currentFullText.substring(0, currentText.length + 1)
      );
    }, isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentTextIndex, texts, speed, deleteSpeed, pauseDuration]);

  return (
    <span className="relative">
      {currentText}
      <span className="inline-block w-0.5 h-6 bg-blue-600 ml-1 animate-pulse" />
    </span>
  );
};
