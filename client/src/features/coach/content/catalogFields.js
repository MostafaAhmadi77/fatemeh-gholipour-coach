// Which fields the coach edits for each catalog kind, and how list fields (one item per line)
// convert between the form text and the saved arrays.
import { courseCategories, programCategories } from '@/data/catalog';

export const CATALOG_KINDS = {
  courses: {
    label: 'دوره‌ها',
    categories: courseCategories,
    publicPath: '/courses',
    blank: () => ({
      title: '',
      category: courseCategories[0].id,
      subtitle: '',
      description: '',
      price: 0,
      level: 'مبتدی',
      format: 'آنلاین',
      durationWeeks: 4,
      lessons: 8,
      featured: false,
      outcomes: [],
      syllabus: [],
    }),
    text: [
      ['subtitle', 'زیرعنوان'],
      ['level', 'سطح'],
      ['format', 'نوع برگزاری'],
    ],
    numbers: [
      ['price', 'قیمت (هزار تومان)'],
      ['durationWeeks', 'مدت (هفته)'],
      ['lessons', 'تعداد جلسات'],
    ],
    lists: [['outcomes', 'دستاوردها (هر خط یک مورد)']],
  },
  programTypes: {
    label: 'نوع برنامه‌ها',
    categories: programCategories,
    publicPath: '/programs',
    blank: () => ({
      title: '',
      category: programCategories[0].id,
      tagline: '',
      description: '',
      price: 0,
      sessionsPerWeek: 3,
      featured: false,
      includes: [],
      modules: ['workout', 'viewer', 'progress', 'chat'],
    }),
    text: [['tagline', 'شعار کوتاه']],
    numbers: [
      ['price', 'قیمت ماهانه (هزار تومان)'],
      ['sessionsPerWeek', 'جلسه در هفته'],
    ],
    lists: [['includes', 'شامل (هر خط یک مورد)']],
    hasModules: true,
  },
};

export const listToText = (list) => (list ?? []).join('\n');
export const textToList = (text) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
