import type { Interest } from '~/types/lifestyle'

/** Kategori minat komunitas (taksonomi tetap, dipakai filter & label komunitas) */
export const interests: Interest[] = [
  { id: 'sports', label: 'Running & Sports', short: 'Lari & olahraga', icon: 'lucide:footprints' },
  { id: 'social', label: 'Social & Lifestyle', short: 'Nongkrong & ngobrol', icon: 'lucide:sparkles' },
  { id: 'arts', label: 'Arts & Creativity', short: 'Bikin & berkarya', icon: 'lucide:palette' },
  { id: 'outdoor', label: 'Outdoor & Adventure', short: 'Jalan & alam', icon: 'lucide:mountain' },
  { id: 'learning', label: 'Learning & Growth', short: 'Belajar bareng', icon: 'lucide:book-open' },
  { id: 'food', label: 'Food & Culture', short: 'Makan & budaya', icon: 'lucide:utensils' },
]
