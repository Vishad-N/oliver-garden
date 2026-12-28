'use client';

import { useEffect } from 'react';
import { initSite } from '../lib/behaviour';

export default function SiteScripts() {
  useEffect(() => initSite(), []);
  return null;
}
