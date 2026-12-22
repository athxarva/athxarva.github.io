// Each project's live home-page card and its shape, looked up by link.
// Used by the home work grid and the footer's hover preview, so both show the same card.
import SorceaCard from './SorceaCard.astro';
import AibiCard from './AibiCard.astro';
import AsuCard from './AsuCard.astro';
import WaterCard from './WaterCard.astro';
import FinsyncCard from './FinsyncCard.astro';
import AmaCard from './AmaCard.astro';
import TeslaCard from './TeslaCard.astro';
import { featured, others } from '../../data/site';

const [asu, sorcea, aibi, water] = featured;
const [tesla, ama] = others;

export const cards = new Map<string, { Card: any; ratio: string }>([
  [sorcea.href, { Card: SorceaCard, ratio: '4 / 3' }],
  [aibi.href, { Card: AibiCard, ratio: '5 / 4' }],
  [asu.href, { Card: AsuCard, ratio: '6 / 5' }],
  [water.href, { Card: WaterCard, ratio: '1 / 1' }],
  // On the Play page, not the Work grid.
  ['/projects/finsync', { Card: FinsyncCard, ratio: '4 / 3' }],
  [tesla.href, { Card: TeslaCard, ratio: '1 / 1' }],
  [ama.href, { Card: AmaCard, ratio: '4 / 3' }],
]);
