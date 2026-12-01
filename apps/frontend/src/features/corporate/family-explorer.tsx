import { families } from './content';
import { EquipmentShowcase } from './equipment-showcase';

const scenes: Record<string, { photo: string; description: string }> = {
  'washing-extraction': {
    photo: '/assets/hero-machines.webp',
    description:
      'Wash and extract in one drum, or pair a washing machine with a dedicated hydro extractor.',
  },
  drying: {
    photo: '/assets/corporate-drying.webp',
    description:
      'Match a tumble dryer to your wash load, or choose a stacked washer-dryer when floor space is tight.',
  },
  'dry-cleaning': {
    photo: '/assets/editorial/garments.webp',
    description:
      'Explore PERC and MTO dry-cleaning machines for tailored garments and specialist fabric care.',
  },
  'ironing-finishing': {
    photo: '/assets/corporate-linen.webp',
    description:
      'Finish sheets on a flatwork ironer, or shape individual garments with ironing tables and presses.',
  },
  'steam-utilities': {
    photo: '/assets/corporate-utilities.webp',
    description:
      'Compare electric and oil-fired boilers to supply steam to the equipment on your laundry floor.',
  },
  automation: {
    photo: '/assets/editorial/automation.webp',
    description:
      'Move flat linen from finishing to folding with a machine suited to your linen widths and daily volume.',
  },
};

export function EquipmentGallery() {
  return (
    <EquipmentShowcase
      ranges={families.map(({ name, slug, image }) => ({ name, slug, image, ...scenes[slug] }))}
    />
  );
}
