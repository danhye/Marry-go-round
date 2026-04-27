import { I18nextProvider } from 'react-i18next';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { i18n } from './index';

export function I18nProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const syncDocumentLanguage = (language: string) => {
      document.documentElement.lang = language;
    };

    syncDocumentLanguage(i18n.language);
    i18n.on('languageChanged', syncDocumentLanguage);

    return () => {
      i18n.off('languageChanged', syncDocumentLanguage);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
