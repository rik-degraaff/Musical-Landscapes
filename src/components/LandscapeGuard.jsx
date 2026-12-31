import React from 'react';
import {t} from '../i18n/index.js';
import { RotateCw } from 'lucide-react';

export async function requestLandscape() {
  try { await screen.orientation?.lock?.('landscape'); } catch {}
}

export function LandscapeGuard() {
  async function enter() {
    try { await document.documentElement.requestFullscreen?.(); } catch {}
    await requestLandscape();
  }
  return <div className="landscape-guard" role="dialog" aria-label={t('Landscape orientation required')}><button onClick={enter} aria-label={t('Enter landscape fullscreen')} title={t('Enter landscape fullscreen')}><RotateCw size={48}/></button><strong>{t('Landscape required')}</strong></div>;
}