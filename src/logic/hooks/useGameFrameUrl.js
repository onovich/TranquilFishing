import { useMemo } from 'react';
import { PROJECT_META } from '../../data/projectMeta.js';

export function useGameFrameUrl() {
  return useMemo(() => `${import.meta.env.BASE_URL}${PROJECT_META.gameEntry}`, []);
}
