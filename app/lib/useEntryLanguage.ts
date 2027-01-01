'use client';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

// A localized entry sets the initial language once. Later visitor choices win.
export function useEntryLanguage(initialLanguage?: 'en' | 'fr') {
  const { language, setLanguage } = useLanguage();
  const initialized = useRef<string | undefined>(undefined);
  const [ready, setReady] = useState(!initialLanguage);
  useEffect(() => {
    if (initialLanguage && initialized.current !== initialLanguage) {
      initialized.current = initialLanguage;
      setLanguage(initialLanguage);
    }
    setReady(true);
  }, [initialLanguage, setLanguage]);
  return { language: (ready ? language : initialLanguage || language) as 'en' | 'fr', setLanguage };
}
