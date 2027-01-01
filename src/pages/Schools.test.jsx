import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { existsSync } from 'node:fs';
import { StaticRouter } from 'react-router-dom';
import { AuthProvider } from '../lib/AuthContext';
import { ThemeProvider } from '../components/ThemeProvider';
import { LanguageProvider } from '../i18n/LanguageContext';
import Schools from './Schools';

describe('schools page', () => {
  it.each(['en', 'fr', 'es'])('%s: has its own video file and a way to write to us', (lang) => {
    const html = renderToString(
      <ThemeProvider>
        <LanguageProvider initialLang={lang}>
          <AuthProvider initialAuth={{ user: null, isLoadingAuth: false, authChecked: true }}>
            <StaticRouter location="/schools"><Schools /></StaticRouter>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>,
    );
    expect(html).toContain(`src="/videos/schools-${lang}.mp4"`);
    for (const ext of ['mp4', 'jpg']) expect(existsSync(`public/videos/schools-${lang}.${ext}`)).toBe(true);
    expect(html).toContain('href="mailto:support@road2cissp.com?subject=');
    expect(html).not.toContain('schools.');
  });
});
