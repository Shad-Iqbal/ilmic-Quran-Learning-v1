import { Lesson, ExerciseType } from './types';

// Based on the "Quran Porun" book structure
// Lesson 1-6: Lips and Tongue Tip
// Lesson 7: Middle of Tongue
// Lesson 8: Edge of Tongue
// Lesson 9: Back of Tongue
// Lesson 10: Throat (Halk)

export const COURSE_DATA: Lesson[] = [
  {
    id: 'l1',
    title: 'পাঠ ১: মা এবং বা',
    description: 'ঠোঁট থেকে বের হওয়া অক্ষর (Letters from the lips)',
    isLocked: false,
    stars: 0,
    exercises: [
      {
        id: 'ex1_1',
        arabic: 'م',
        transliteration: 'Mim',
        banglaMeaning: 'মাইক (Mike)',
        instructionBangla: 'ঠোঁট মিলিয়ে উচ্চারণ করুন। অনেকটা "মাইক" এর "ম" এর মতো।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Lips'
      },
      {
        id: 'ex1_2',
        arabic: 'ب',
        transliteration: 'Ba',
        banglaMeaning: 'ব্যাট (Bat)',
        instructionBangla: 'দুই ঠোঁট শক্ত করে মিলিয়ে খুলুন। ব্যাটের নিচে বলের মতো ১টি নোকতা।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Lips'
      },
      {
        id: 'ex1_3',
        arabic: 'مَ',
        transliteration: 'Ma',
        instructionBangla: 'যবর (Fatha) দিয়ে পড়ুন: মা',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Lips'
      },
      {
        id: 'ex1_4',
        arabic: 'বَ',
        transliteration: 'Ba',
        instructionBangla: 'যবর (Fatha) দিয়ে পড়ুন: বা',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Lips'
      }
    ]
  },
  {
    id: 'l2',
    title: 'পাঠ ২: ওয়াও এবং ফা',
    description: 'ঠোঁট গোল করা এবং দাঁত লাগানো (Rounding lips & Teeth)',
    isLocked: false,
    stars: 0,
    exercises: [
      {
        id: 'ex2_1',
        arabic: 'و',
        transliteration: 'Waw',
        instructionBangla: 'ঠোঁট গোল করে উচ্চারণ করুন। ওয়াও!',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Lips'
      },
      {
        id: 'ex2_2',
        arabic: 'ف',
        transliteration: 'Fa',
        instructionBangla: 'উপরের দাঁত নিচের ঠোঁটে লাগিয়ে বাতাস বের করুন।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Lips'
      },
      {
        id: 'ex2_3',
        arabic: 'وَ',
        transliteration: 'Wa',
        instructionBangla: 'যবর দিয়ে পড়ুন: ওয়া',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Lips'
      },
      {
        id: 'ex2_4',
        arabic: 'فَ',
        transliteration: 'Fa',
        instructionBangla: 'যবর দিয়ে পড়ুন: ফা',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Lips'
      }
    ]
  },
  {
    id: 'l3',
    title: 'পাঠ ৩: সা, যা এবং যোয়া',
    description: 'জিহ্বার আগা (Tip of the tongue)',
    isLocked: false,
    stars: 0,
    exercises: [
      {
        id: 'ex3_1',
        arabic: 'ث',
        transliteration: 'Sa',
        instructionBangla: 'জিহ্বার আগা উপরের দাঁতের আগায় লাগিয়ে নরমভাবে বাতাস বের করুন।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      },
      {
        id: 'ex3_2',
        arabic: 'ذ',
        transliteration: 'Za',
        instructionBangla: 'জিহ্বার আগা উপরের দাঁতের আগায় লাগিয়ে নরমভাবে "যা" বলুন।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      },
      {
        id: 'ex3_3',
        arabic: 'ظ',
        transliteration: 'Zoa',
        instructionBangla: 'এটা মোটা অক্ষর। জিহ্বার আগা ও দাঁতের আগা, কিন্তু আওয়াজ হবে মোটা।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      },
      {
        id: 'ex3_4',
        arabic: 'ثَ',
        transliteration: 'Sa',
        instructionBangla: 'যবর দিয়ে পড়ুন: সা (নরম)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      },
      {
        id: 'ex3_5',
        arabic: 'ذَ',
        transliteration: 'Za',
        instructionBangla: 'যবর দিয়ে পড়ুন: যা (নরম)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      },
      {
        id: 'ex3_6',
        arabic: 'ظَ',
        transliteration: 'Zoa',
        instructionBangla: 'যবর দিয়ে পড়ুন: যোয়া (মোটা)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      }
    ]
  },
  {
    id: 'l4',
    title: 'পাঠ ৪: তা, দা এবং ত্ব',
    description: 'জিহ্বার আগা ও দাঁতের গোড়া (Tip of tongue & root of teeth)',
    isLocked: false,
    stars: 0,
    exercises: [
      {
        id: 'ex4_1',
        arabic: 'ت',
        transliteration: 'Ta',
        banglaMeaning: 'টমেটো (Tomato)',
        instructionBangla: 'জিহ্বার আগা উপরের দাঁতের গোড়ায় লাগান। উপরে ২ নোকতা।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      },
      {
        id: 'ex4_2',
        arabic: 'د',
        transliteration: 'Da',
        banglaMeaning: 'ডোনাট (Donut)',
        instructionBangla: 'জিহ্বার আগা উপরের দাঁতের গোড়ায়।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      },
      {
        id: 'ex4_3',
        arabic: 'ط',
        transliteration: 'Toin',
        instructionBangla: 'এটা মোটা অক্ষর। জিহ্বার আগা ও দাঁতের গোড়া।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      },
      {
        id: 'ex4_4',
        arabic: 'تَ',
        transliteration: 'Ta',
        instructionBangla: 'যবর দিয়ে পড়ুন: তা',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      },
      {
        id: 'ex4_5',
        arabic: 'دَ',
        transliteration: 'Da',
        instructionBangla: 'যবর দিয়ে পড়ুন: দা',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      },
      {
        id: 'ex4_6',
        arabic: 'طَ',
        transliteration: 'Toa',
        instructionBangla: 'যবর দিয়ে পড়ুন: ত্ব (মোটা)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Tip'
      }
    ]
  },
  {
    id: 'l5',
    title: 'পাঠ ৫: যা, সা এবং সোয়া',
    description: 'জিহ্বার আগা ও নিচের দাঁত (Tip of tongue & lower teeth)',
    isLocked: false,
    stars: 0,
    exercises: [
      {
        id: 'ex5_1',
        arabic: 'ز',
        transliteration: 'Za',
        banglaMeaning: 'কলা (Mauz)',
        instructionBangla: 'মৌমাছির মতো ভোঁ ভোঁ শব্দ হবে। শক্তভাবে উচ্চারণ করুন।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Teeth'
      },
      {
        id: 'ex5_2',
        arabic: 'س',
        transliteration: 'Sa',
        banglaMeaning: 'সাপ (Snake)',
        instructionBangla: 'শিস দেওয়ার মতো শব্দ হবে।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Teeth'
      },
      {
        id: 'ex5_3',
        arabic: 'ص',
        transliteration: 'Sod',
        instructionBangla: 'মোটা অক্ষর। শিস ধ্বনি হবে কিন্তু মুখ গোল হবে না।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Teeth'
      },
      {
        id: 'ex5_4',
        arabic: 'زَ',
        transliteration: 'Za',
        instructionBangla: 'যবর দিয়ে পড়ুন: যা (শক্ত)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Teeth'
      },
      {
        id: 'ex5_5',
        arabic: 'سَ',
        transliteration: 'Sa',
        instructionBangla: 'যবর দিয়ে পড়ুন: সা (শিস)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Teeth'
      },
      {
        id: 'ex5_6',
        arabic: 'صَ',
        transliteration: 'Soa',
        instructionBangla: 'যবর দিয়ে পড়ুন: ছ্ব (মোটা)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Teeth'
      }
    ]
  },
  {
    id: 'l6',
    title: 'পাঠ ৬: লা, না এবং রা',
    description: 'জিহ্বার কিনারা ও আগা (Edges & Tip)',
    isLocked: false,
    stars: 0,
    exercises: [
      {
        id: 'ex6_1',
        arabic: 'ل',
        transliteration: 'Lam',
        banglaMeaning: 'ল্যাম্প (Lamp)',
        instructionBangla: 'জিহ্বার আগা উপরের তালুতে লাগিয়ে।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue'
      },
      {
        id: 'ex6_2',
        arabic: 'ن',
        transliteration: 'Nun',
        banglaMeaning: 'নুন (Moon)',
        instructionBangla: 'জিহ্বার আগা উপরের তালুতে। পেটে ১ নোকতা।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue'
      },
      {
        id: 'ex6_3',
        arabic: 'ر',
        transliteration: 'Ra',
        banglaMeaning: 'রিং (Ring)',
        instructionBangla: 'জিহ্বার আগার উল্টো পিঠ উপরের তালুতে লাগিয়ে।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue'
      },
      {
        id: 'ex6_4',
        arabic: 'لَ',
        transliteration: 'La',
        instructionBangla: 'যবর দিয়ে পড়ুন: লা',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue'
      },
      {
        id: 'ex6_5',
        arabic: 'নَ',
        transliteration: 'Na',
        instructionBangla: 'যবর দিয়ে পড়ুন: না',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue'
      },
      {
        id: 'ex6_6',
        arabic: 'رَ',
        transliteration: 'Ra',
        instructionBangla: 'যবর দিয়ে পড়ুন: র (মোটা)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue'
      }
    ]
  },
  {
    id: 'l7',
    title: 'পাঠ ৭: জিম, শীন এবং ইয়া',
    description: 'জিহ্বার মধ্যখান (Middle of the tongue)',
    isLocked: false,
    stars: 0,
    exercises: [
      {
        id: 'ex7_1',
        arabic: 'ج',
        transliteration: 'Jim',
        banglaMeaning: 'জাহাজ (Ship)',
        instructionBangla: 'জিহ্বার মধ্যখান উপরের তালুর সাথে লাগিয়ে। নিচে ১ নোকতা।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Middle'
      },
      {
        id: 'ex7_2',
        arabic: 'ش',
        transliteration: 'Shin',
        banglaMeaning: 'শসা (Cucumber)',
        instructionBangla: 'জিহ্বার মধ্যখান উপরের তালুর সাথে লাগিয়ে। উপরে ৩ নোকতা।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Middle'
      },
      {
        id: 'ex7_3',
        arabic: 'ي',
        transliteration: 'Ya',
        instructionBangla: 'জিহ্বার মধ্যখান উপরের তালুর সাথে লাগিয়ে। নিচে ২ নোকতা।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Middle'
      },
      {
        id: 'ex7_4',
        arabic: 'جَ',
        transliteration: 'Ja',
        instructionBangla: 'যবর দিয়ে পড়ুন: জা',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Middle'
      },
      {
        id: 'ex7_5',
        arabic: 'شَ',
        transliteration: 'Sha',
        instructionBangla: 'যবর দিয়ে পড়ুন: শা',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Middle'
      }
    ]
  },
  {
    id: 'l8',
    title: 'পাঠ ৮: দোয়াদ',
    description: 'জিহ্বার কিনারা (Side of the tongue)',
    isLocked: false,
    stars: 0,
    exercises: [
      {
        id: 'ex8_1',
        arabic: 'ض',
        transliteration: 'Dhod',
        instructionBangla: 'জিহ্বার গোড়ার কিনারা উপরের দাঁতের মাড়ির সাথে লাগিয়ে মোটা করে।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Side'
      },
      {
        id: 'ex8_2',
        arabic: 'ضَ',
        transliteration: 'Dho',
        instructionBangla: 'যবর দিয়ে পড়ুন: দ্বোয়া (মোটা)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Side'
      },
      {
        id: 'ex8_3',
        arabic: 'ضِ',
        transliteration: 'Dhi',
        instructionBangla: 'যের (Kasra) দিয়ে পড়ুন: দ্বী',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Side'
      }
    ]
  },
  {
    id: 'l9',
    title: 'পাঠ ৯: ক্বফ এবং কাফ',
    description: 'জিহ্বার গোড়া (Back of the tongue)',
    isLocked: false,
    stars: 0,
    exercises: [
      {
        id: 'ex9_1',
        arabic: 'ق',
        transliteration: 'Qof',
        instructionBangla: 'জিহ্বার একদম গোড়া উপরের নরম তালুর সাথে লাগিয়ে মোটা করে।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Back'
      },
      {
        id: 'ex9_2',
        arabic: 'ك',
        transliteration: 'Kaf',
        instructionBangla: 'জিহ্বার গোড়া থেকে একটু আগে উপরের তালুর সাথে লাগিয়ে পাতলা করে।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Back'
      },
      {
        id: 'ex9_3',
        arabic: 'قَ',
        transliteration: 'Qa',
        instructionBangla: 'যবর দিয়ে পড়ুন: ক্ব (মোটা)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Back'
      },
      {
        id: 'ex9_4',
        arabic: 'كَ',
        transliteration: 'Ka',
        instructionBangla: 'যবর দিয়ে পড়ুন: কা (পাতলা)',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Tongue Back'
      }
    ]
  },
  {
    id: 'l10',
    title: 'পাঠ ১০: হলকের অক্ষর',
    description: 'গলার ৩টি অংশ (The Throat Letters)',
    isLocked: false,
    stars: 0,
    exercises: [
      {
        id: 'ex10_1',
        arabic: 'ء',
        transliteration: 'Hamza',
        instructionBangla: 'গলার শুরু থেকে (বুকের দিক থেকে)।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Throat'
      },
      {
        id: 'ex10_2',
        arabic: 'ه',
        transliteration: 'Ha',
        instructionBangla: 'গলার শুরু থেকে। হালকা করে "হ"।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Throat'
      },
      {
        id: 'ex10_3',
        arabic: 'ع',
        transliteration: 'Ain',
        instructionBangla: 'গলার মধ্যখান থেকে চিপে উচ্চারণ করুন।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Throat'
      },
      {
        id: 'ex10_4',
        arabic: 'ح',
        transliteration: 'Ha (Strong)',
        instructionBangla: 'গলার মধ্যখান থেকে পরিষ্কার শিস বা বাতাস বের করে।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Throat'
      },
      {
        id: 'ex10_5',
        arabic: 'غ',
        transliteration: 'Ghain',
        instructionBangla: 'গলার শেষ মাথা (মুখের দিক) থেকে। গড়গড়া করার মতো।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Throat'
      },
      {
        id: 'ex10_6',
        arabic: 'خ',
        transliteration: 'Kha',
        instructionBangla: 'গলার শেষ মাথা থেকে। অনেকটা খকখক কাশির মতো।',
        type: ExerciseType.LETTER,
        makhrajGroup: 'Throat'
      }
    ]
  }
];