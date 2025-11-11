import { useEffect, useState } from 'react';

export default function useTypingEffect(texts, speed = 100, pause = 150) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [char, setChar] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[index];
    let timeout;

    if (deleting) {
      timeout = setTimeout(() => {
        setText(current.substring(0, char - 1));
        setChar(char - 1);
      }, speed / 2);
    } else {
      timeout = setTimeout(() => {
        setText(current.substring(0, char + 1));
        setChar(char + 1);
      }, speed);
    }

    if (!deleting && char === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && char === 0) {
      setDeleting(false);
      setIndex((index + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [char, deleting, index, texts, speed, pause]);

  return text;
}
