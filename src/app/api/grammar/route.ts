import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// Language configurations with grammar rules and dictionaries
const languageConfigs: Record<string, {
  name: string;
  nameEn: string;
  rtl: boolean;
  dictionary: Record<string, string>;
  commonErrors: { pattern: RegExp; correction: string; type: string; explanation: string }[];
  grammarRules: { name: string; description: string }[];
}> = {
  ar: {
    name: 'العربية',
    nameEn: 'Arabic',
    rtl: true,
    dictionary: {
      'الله': 'الله',
      'الذي': 'الذي',
      'التي': 'التي',
      'هذا': 'هذا',
      'هذه': 'هذه',
      'ذلك': 'ذلك',
      'تلك': 'تلك',
      'الذين': 'الذين',
      'اللواتي': 'اللواتي',
      'اللاتي': 'اللاتي',
    },
    commonErrors: [
      { pattern: /إن\s+شاء\s+الله/g, correction: 'إن شاء الله', type: 'خطأ إملائي', explanation: 'الصحيح: إن شاء الله (بهمزة قطع على الألف وفتح الشين)' },
      { pattern: /ان\s+شاء\s+الله/gi, correction: 'إن شاء الله', type: 'خطأ إملائي', explanation: 'الصحيح: إن شاء الله' },
      { pattern: /بسم\s+الله\s+الرحمن\s+الرحيم/g, correction: 'بسم الله الرحمن الرحيم', type: 'تذكير', explanation: 'يكتب: بسم الله الرحمن الرحيم بدون ألف بعد الراء في الرحمن' },
      { pattern: /الرحمٰن/g, correction: 'الرحمن', type: 'خطأ إملائي', explanation: 'الصحيح: الرحمن بدون ألف بعد الراء' },
      { pattern: /إلي\s+[أإآ]/g, correction: 'إلى ال', type: 'خطأ نحوي', explanation: 'إلى حرف جر، يجب إلحاق أل التعريف بالاسم بعدها' },
      { pattern: /اعطي/g, correction: 'أعطى', type: 'خطأ إملائي', explanation: 'الصحيح: أعطى بهمزة قطع وألف مقصورة' },
      { pattern: /قرأه/g, correction: 'قراءة', type: 'خطأ إملائي', explanation: 'الصحيح: قراءة بهمزة على الألف' },
      { pattern: /أيضاَ/g, correction: 'أيضاً', type: 'خطأ إملائي', explanation: 'الصحيح: أيضاً بتنوين فتح' },
      { pattern: /أيضا/g, correction: 'أيضاً', type: 'خطأ إملائي', explanation: 'يجب إضافة تنوين الفتح: أيضاً' },
      { pattern: /لكنه/g, correction: 'لكنه', type: 'خطأ إملائي', explanation: 'الصحيح: لكنه بدون تشديد' },
      { pattern: /لذالك/g, correction: 'لذلك', type: 'خطأ إملائي', explanation: 'الصحيح: ذلك بدون ألف بعد الذال' },
      { pattern: /ذالك/g, correction: 'ذلك', type: 'خطأ إملائي', explanation: 'الصحيح: ذلك بدون ألف بعد الذال' },
      { pattern: /هاذا/g, correction: 'هذا', type: 'خطأ إملائي', explanation: 'الصحيح: هذا بدون ألف قبل الهاء' },
      { pattern: /هاذه/g, correction: 'هذه', type: 'خطأ إملائي', explanation: 'الصحيح: هذه بدون ألف قبل الهاء' },
      { pattern: /الأن/g, correction: 'الآن', type: 'خطأ إملائي', explanation: 'الصحيح: الآن بهمزة مد بعد اللام' },
      { pattern: /الان/g, correction: 'الآن', type: 'خطأ إملائي', explanation: 'الصحيح: الآن بهمزة مد' },
      { pattern: /أيمن\s+الله/g, correction: 'يمين الله', type: 'خطأ لغوي', explanation: 'الصحيح: يمين الله أو (يمين بالله)' },
      { pattern: /إبن/g, correction: 'ابن', type: 'خطأ إملائي', explanation: 'الصحيح: ابن بدون همزة في بداية الكلام' },
      { pattern: /إبنه/g, correction: 'ابنه', type: 'خطأ إملائي', explanation: 'الصحيح: ابنه بدون همزة' },
      { pattern: /إمرأة/g, correction: 'امرأة', type: 'خطأ إملائي', explanation: 'الصحيح: امرأة بدون همزة في البداية' },
      { pattern: /إمرئ/g, correction: 'امرئ', type: 'خطأ إملائي', explanation: 'الصحيح: امرئ بدون همزة في البداية' },
      { pattern: /إسم/g, correction: 'اسم', type: 'خطأ إملائي', explanation: 'الصحيح: اسم بدون همزة في البداية' },
      { pattern: /إثنين/g, correction: 'اثنين', type: 'خطأ إملائي', explanation: 'الصحيح: اثنين بدون همزة قطع' },
      { pattern: /إثنان/g, correction: 'اثنان', type: 'خطأ إملائي', explanation: 'الصحيح: اثنان بدون همزة قطع' },
      { pattern: /الذى/g, correction: 'الذي', type: 'خطأ إملائي', explanation: 'الصحيح: الذي بياء واحدة' },
      { pattern: /التى/g, correction: 'التي', type: 'خطأ إملائي', explanation: 'الصحيح: التي بياء واحدة' },
      { pattern: /ان\s+الله/g, correction: 'إن الله', type: 'خطأ نحوي', explanation: 'إن (بكسر الهمزة) حرف توكيد ونصب' },
      { pattern: /ان\s+المؤمنين/g, correction: 'إن المؤمنين', type: 'خطأ نحوي', explanation: 'إن حرف توكيد ونصب تُكتب بهمزة مكسورة' },
      { pattern: /كان\s+([أإآ])/, correction: 'كان ال', type: 'خطأ نحوي', explanation: 'كان فعل ناسخ، الأسم بعدها يجب أن يكون معرفة' },
      { pattern: /ثم\s+([أإآ])/g, correction: 'ثم ال', type: 'خطأ نحوي', explanation: 'ثم حرف عطف، الأسم بعدها يجب أن يكون معرفة' },
      { pattern: /  +/g, correction: ' ', type: 'مسافات زائدة', explanation: 'يجب إزالة المسافات الزائدة' },
    ],
    grammarRules: [
      { name: 'الجملة الاسمية', description: 'تبدأ باسم وتتكون من مبتدأ وخبر' },
      { name: 'الجملة الفعلية', description: 'تبدأ بفعل وتتكون من فعل وفاعل ومفعول به' },
      { name: 'النعت والمنعوت', description: 'النعت يتبع المنعوت في الإعراب والجنس والعدد' },
      { name: 'العطف', description: 'حروف العطف تربط بين المتعاطفين' },
    ],
  },
  en: {
    name: 'الإنجليزية',
    nameEn: 'English',
    rtl: false,
    dictionary: {
      'the': 'the',
      'a': 'a',
      'an': 'an',
      'is': 'is',
      'are': 'are',
      'was': 'was',
      'were': 'were',
      'have': 'have',
      'has': 'has',
      'had': 'had',
      'will': 'will',
      'would': 'would',
      'could': 'could',
      'should': 'should',
      'their': 'their',
      'there': 'there',
      'they\'re': 'they\'re',
    },
    commonErrors: [
      { pattern: /\bi\s/g, correction: 'I ', type: 'Capitalization', explanation: 'The pronoun "I" should always be capitalized' },
      { pattern: /\bim\s/gi, correction: 'I\'m ', type: 'Contraction', explanation: 'Use "I\'m" (I am) with an apostrophe' },
      { pattern: /\bdont\s/gi, correction: 'don\'t ', type: 'Contraction', explanation: 'Use "don\'t" (do not) with an apostrophe' },
      { pattern: /\bcant\s/gi, correction: 'can\'t ', type: 'Contraction', explanation: 'Use "can\'t" (cannot) with an apostrophe' },
      { pattern: /\bwont\s/gi, correction: 'won\'t ', type: 'Contraction', explanation: 'Use "won\'t" (will not) with an apostrophe' },
      { pattern: /\bdidnt\s/gi, correction: 'didn\'t ', type: 'Contraction', explanation: 'Use "didn\'t" (did not) with an apostrophe' },
      { pattern: /\bdoesnt\s/gi, correction: 'doesn\'t ', type: 'Contraction', explanation: 'Use "doesn\'t" (does not) with an apostrophe' },
      { pattern: /\bisnt\s/gi, correction: 'isn\'t ', type: 'Contraction', explanation: 'Use "isn\'t" (is not) with an apostrophe' },
      { pattern: /\barent\s/gi, correction: 'aren\'t ', type: 'Contraction', explanation: 'Use "aren\'t" (are not) with an apostrophe' },
      { pattern: /\bwasnt\s/gi, correction: 'wasn\'t ', type: 'Contraction', explanation: 'Use "wasn\'t" (was not) with an apostrophe' },
      { pattern: /\bwerent\s/gi, correction: 'weren\'t ', type: 'Contraction', explanation: 'Use "weren\'t" (were not) with an apostrophe' },
      { pattern: /\bhasnt\s/gi, correction: 'hasn\'t ', type: 'Contraction', explanation: 'Use "hasn\'t" (has not) with an apostrophe' },
      { pattern: /\bhavent\s/gi, correction: 'haven\'t ', type: 'Contraction', explanation: 'Use "haven\'t" (have not) with an apostrophe' },
      { pattern: /\bhadnt\s/gi, correction: 'hadn\'t ', type: 'Contraction', explanation: 'Use "hadn\'t" (had not) with an apostrophe' },
      { pattern: /\bwouldnt\s/gi, correction: 'wouldn\'t ', type: 'Contraction', explanation: 'Use "wouldn\'t" (would not) with an apostrophe' },
      { pattern: /\bcouldnt\s/gi, correction: 'couldn\'t ', type: 'Contraction', explanation: 'Use "couldn\'t" (could not) with an apostrophe' },
      { pattern: /\bshouldnt\s/gi, correction: 'shouldn\'t ', type: 'Contraction', explanation: 'Use "shouldn\'t" (should not) with an apostrophe' },
      { pattern: /\bthier\b/gi, correction: 'their', type: 'Spelling', explanation: 'Correct spelling: their (possession)' },
      { pattern: /\brecieve\b/gi, correction: 'receive', type: 'Spelling', explanation: 'Remember: "i before e except after c"' },
      { pattern: /\bbeleive\b/gi, correction: 'believe', type: 'Spelling', explanation: 'Remember: "i before e except after c"' },
      { pattern: /\baccomodate\b/gi, correction: 'accommodate', type: 'Spelling', explanation: 'Correct spelling: accommodate (double c and double m)' },
      { pattern: /\boccured\b/gi, correction: 'occurred', type: 'Spelling', explanation: 'Correct spelling: occurred (double r)' },
      { pattern: /\bseperate\b/gi, correction: 'separate', type: 'Spelling', explanation: 'Correct spelling: separate (not seperate)' },
      { pattern: /\bdefinately\b/gi, correction: 'definitely', type: 'Spelling', explanation: 'Correct spelling: definitely' },
      { pattern: /\bneccessary\b/gi, correction: 'necessary', type: 'Spelling', explanation: 'Correct spelling: necessary (one c, two s)' },
      { pattern: /\bbeautifull\b/gi, correction: 'beautiful', type: 'Spelling', explanation: 'Correct spelling: beautiful (one l at the end)' },
      { pattern: /\busefull\b/gi, correction: 'useful', type: 'Spelling', explanation: 'Correct spelling: useful (one l at the end)' },
      { pattern: /\bgrateful\b/gi, correction: 'grateful', type: 'Spelling', explanation: 'Correct spelling: grateful (not greatful)' },
      { pattern: /\bwich\b/gi, correction: 'which', type: 'Spelling', explanation: 'Correct spelling: which' },
      { pattern: /\bthru\b/gi, correction: 'through', type: 'Spelling', explanation: 'Correct spelling: through' },
      { pattern: /\balot\b/gi, correction: 'a lot', type: 'Spelling', explanation: 'Correct spelling: a lot (two words)' },
      { pattern: /\byour\s+welcome\b/gi, correction: 'you\'re welcome', type: 'Grammar', explanation: 'Use "you\'re" (you are) not "your" (possession)' },
      { pattern: /\byour\s+right\b/gi, correction: 'you\'re right', type: 'Grammar', explanation: 'Use "you\'re" (you are) not "your"' },
      { pattern: /\bits\s+a\b/gi, correction: 'it\'s a', type: 'Grammar', explanation: 'Use "it\'s" (it is) not "its" (possession)' },
      { pattern: /\btheir\s+is\b/gi, correction: 'there is', type: 'Grammar', explanation: 'Use "there" (place/existence) not "their" (possession)' },
      { pattern: /\btheir\s+are\b/gi, correction: 'there are', type: 'Grammar', explanation: 'Use "there" (place/existence) not "their"' },
      { pattern: /\b  +/g, correction: ' ', type: 'Double Space', explanation: 'Remove extra spaces' },
      { pattern: /\ba\s+[aeiou]/gi, correction: 'an ', type: 'Grammar', explanation: 'Use "an" before vowel sounds' },
    ],
    grammarRules: [
      { name: 'Subject-Verb Agreement', description: 'The verb must agree with the subject in number' },
      { name: 'Tense Consistency', description: 'Maintain consistent verb tenses throughout' },
      { name: 'Article Usage', description: 'Use "a/an" for indefinite and "the" for definite nouns' },
      { name: 'Punctuation', description: 'Proper use of commas, periods, and other punctuation' },
    ],
  },
  fr: {
    name: 'الفرنسية',
    nameEn: 'Français',
    rtl: false,
    dictionary: {
      'le': 'le',
      'la': 'la',
      'les': 'les',
      'un': 'un',
      'une': 'une',
      'des': 'des',
      'est': 'est',
      'sont': 'sont',
      'avoir': 'avoir',
      'être': 'être',
    },
    commonErrors: [
      { pattern: /\bje\s+suis\s+([aeiou])/gi, correction: "j'suis ", type: 'Grammaire', explanation: 'Élision obligatoire avec "je" devant une voyelle' },
      { pattern: /\bde\s+les\b/gi, correction: 'des', type: 'Grammaire', explanation: 'Contraction obligatoire: de + les = des' },
      { pattern: /\bà\s+le\b/gi, correction: 'au', type: 'Grammaire', explanation: 'Contraction obligatoire: à + le = au' },
      { pattern: /\bà\s+les\b/gi, correction: 'aux', type: 'Grammaire', explanation: 'Contraction obligatoire: à + les = aux' },
      { pattern: /\bde\s+le\b/gi, correction: 'du', type: 'Grammaire', explanation: 'Contraction obligatoire: de + le = du' },
      { pattern: /\bc\s+est\b/gi, correction: "c'est", type: 'Grammaire', explanation: 'Apostrophe obligatoire: c\'est' },
      { pattern: /\bj\s+ai\b/gi, correction: "j'ai", type: 'Grammaire', explanation: 'Apostrophe obligatoire: j\'ai' },
      { pattern: /\bn\s+est\s+pas\b/gi, correction: "n'est pas", type: 'Grammaire', explanation: 'Apostrophe obligatoire: n\'est' },
      { pattern: /\bsa\s+va\b/gi, correction: 'ça va', type: 'Orthographe', explanation: 'Correct: ça va (démonstratif) pas sa (possessif)' },
      { pattern: /\bc\s+etait\b/gi, correction: "c'était", type: 'Grammaire', explanation: 'Apostrophe obligatoire: c\'était' },
      { pattern: /\b  +/g, correction: ' ', type: 'Espace double', explanation: 'Supprimer les espaces supplémentaires' },
    ],
    grammarRules: [
      { name: 'Accord sujet-verbe', description: 'Le verbe s\'accorde avec le sujet en nombre et en personne' },
      { name: 'Accord adjectif-nom', description: 'L\'adjectif s\'accorde en genre et en nombre avec le nom' },
      { name: 'Articles définis', description: 'le, la, les s\'accordent avec le nom' },
      { name: 'Conjugaison', description: 'Utiliser le temps et le mode appropriés' },
    ],
  },
  de: {
    name: 'الألمانية',
    nameEn: 'Deutsch',
    rtl: false,
    dictionary: {
      'der': 'der',
      'die': 'die',
      'das': 'das',
      'den': 'den',
      'dem': 'dem',
      'ist': 'ist',
      'sind': 'sind',
      'haben': 'haben',
      'sein': 'sein',
    },
    commonErrors: [
      { pattern: /\bich\s+bin\s+([aeiou])/gi, correction: 'ich bin ', type: 'Grammatik', explanation: 'Korrekte Konjugation von sein' },
      { pattern: /\bdu\s+bist\b/gi, correction: 'du bist', type: 'Grammatik', explanation: 'Korrekte Konjugation von sein' },
      { pattern: /\ber\s+ist\b/gi, correction: 'er ist', type: 'Grammatik', explanation: 'Korrekte Konjugation von sein' },
      { pattern: /\bwir\s+sind\b/gi, correction: 'wir sind', type: 'Grammatik', explanation: 'Korrekte Konjugation von sein' },
      { pattern: /\bdas\s+ist\s+([aeiou])/gi, correction: 'das ist ', type: 'Grammatik', explanation: 'Korrekte Konjugation' },
      { pattern: /\b  +/g, correction: ' ', type: 'Doppeltes Leerzeichen', explanation: 'Überflüssige Leerzeichen entfernen' },
    ],
    grammarRules: [
      { name: 'Artikel', description: 'Der, Die, Das entsprechend dem Genus' },
      { name: 'Kasus', description: 'Nominativ, Akkusativ, Dativ, Genitiv' },
      { name: 'Wortstellung', description: 'Verb an zweiter Stelle im Hauptsatz' },
    ],
  },
  es: {
    name: 'الإسبانية',
    nameEn: 'Español',
    rtl: false,
    dictionary: {
      'el': 'el',
      'la': 'la',
      'los': 'los',
      'las': 'las',
      'un': 'un',
      'una': 'una',
      'es': 'es',
      'son': 'son',
      'estar': 'estar',
      'ser': 'ser',
    },
    commonErrors: [
      { pattern: /\byo\s+soy\b/gi, correction: 'yo soy', type: 'Gramática', explanation: 'Conjugación correcta de ser' },
      { pattern: /\btú\s+eres\b/gi, correction: 'tú eres', type: 'Gramática', explanation: 'Conjugación correcta de ser' },
      { pattern: /\bel\s+([aeiou])/gi, correction: 'el ', type: 'Gramática', explanation: 'Artículo masculino' },
      { pattern: /\b  +/g, correction: ' ', type: 'Espacio doble', explanation: 'Eliminar espacios adicionales' },
    ],
    grammarRules: [
      { name: 'Concordancia', description: 'Sustantivo y adjetivo concuerdan en género y número' },
      { name: 'Ser vs Estar', description: 'Usar ser para características permanentes, estar para temporales' },
    ],
  },
  tr: {
    name: 'التركية',
    nameEn: 'Türkçe',
    rtl: false,
    dictionary: {
      'bir': 'bir',
      'bu': 'bu',
      'şu': 'şu',
      'o': 'o',
      've': 've',
      'veya': 'veya',
      'ama': 'ama',
      'fakat': 'fakat',
      'için': 'için',
    },
    commonErrors: [
      { pattern: /\b  +/g, correction: ' ', type: 'Çift boşluk', explanation: 'Fazla boşlukları kaldırın' },
      { pattern: /\bde\s+([aeiou])/gi, correction: 'de ', type: 'Dilbilgisi', explanation: 'Bağlaç doğru kullanımı' },
    ],
    grammarRules: [
      { name: 'Ünlü Uyumu', description: 'Küçük ve büyük ünlü uyumu kuralları' },
      { name: 'Ekler', description: 'Hal ekleri ve çekim ekleri' },
    ],
  },
  ur: {
    name: 'الأردية',
    nameEn: 'اردو',
    rtl: true,
    dictionary: {
      'ہے': 'ہے',
      'ہیں': 'ہیں',
      'تھا': 'تھا',
      'تھی': 'تھی',
      'تھے': 'تھے',
      'تھیں': 'تھیں',
      'اور': 'اور',
      'کا': 'کا',
      'کی': 'کی',
      'کے': 'کے',
    },
    commonErrors: [
      { pattern: /  +/g, correction: ' ', type: 'اضافی جگہ', explanation: 'اضافی جگہیں ہٹائیں' },
    ],
    grammarRules: [
      { name: 'فعل کی گردان', description: 'فعل کی درست گردان' },
      { name: 'جملے کی ساخت', description: 'درست جملے کی تشکیل' },
    ],
  },
  fa: {
    name: 'الفارسية',
    nameEn: 'فارسی',
    rtl: true,
    dictionary: {
      'است': 'است',
      'هست': 'هست',
      'این': 'این',
      'آن': 'آن',
      'و': 'و',
      'در': 'در',
      'به': 'به',
      'از': 'از',
    },
    commonErrors: [
      { pattern: /  +/g, correction: ' ', type: 'فاصله اضافی', explanation: 'حذف فاصله‌های اضافی' },
    ],
    grammarRules: [
      { name: 'صرف فعل', description: 'صرف صحیح افعال' },
      { name: 'ساخت جملات', description: 'ساختار صحیح جملات' },
    ],
  },
  zh: {
    name: 'الصينية',
    nameEn: '中文',
    rtl: false,
    dictionary: {
      '的': '的',
      '是': '是',
      '在': '在',
      '有': '有',
      '和': '和',
      '了': '了',
      '不': '不',
      '我': '我',
      '你': '你',
      '他': '他',
    },
    commonErrors: [
      { pattern: /的\s+的+/g, correction: '的', type: '语法错误', explanation: '删除重复的"的"' },
    ],
    grammarRules: [
      { name: '词序', description: '主语+谓语+宾语的基本词序' },
      { name: '量词', description: '正确使用量词' },
    ],
  },
  ja: {
    name: 'اليابانية',
    nameEn: '日本語',
    rtl: false,
    dictionary: {
      'は': 'は',
      'が': 'が',
      'を': 'を',
      'に': 'に',
      'で': 'で',
      'の': 'の',
      'です': 'です',
      'ます': 'ます',
    },
    commonErrors: [
      { pattern: /は\s+は/g, correction: 'は', type: '文法', explanation: '重複する助詞を削除' },
    ],
    grammarRules: [
      { name: '助詞', description: '正しい助詞の使用' },
      { name: '敬語', description: '適切な敬語表現' },
    ],
  },
  ru: {
    name: 'الروسية',
    nameEn: 'Русский',
    rtl: false,
    dictionary: {
      'и': 'и',
      'в': 'в',
      'на': 'на',
      'не': 'не',
      'что': 'что',
      'это': 'это',
      'как': 'как',
    },
    commonErrors: [
      { pattern: /\b  +/g, correction: ' ', type: 'Двойной пробел', explanation: 'Удалите лишние пробелы' },
    ],
    grammarRules: [
      { name: 'Падежи', description: 'Правильное склонение существительных' },
      { name: 'Спряжение', description: 'Правильное спряжение глаголов' },
    ],
  },
  pt: {
    name: 'البرتغالية',
    nameEn: 'Português',
    rtl: false,
    dictionary: {
      'o': 'o',
      'a': 'a',
      'os': 'os',
      'as': 'as',
      'um': 'um',
      'uma': 'uma',
      'é': 'é',
      'são': 'são',
    },
    commonErrors: [
      { pattern: /\b  +/g, correction: ' ', type: 'Espaço duplo', explanation: 'Remover espaços adicionais' },
    ],
    grammarRules: [
      { name: 'Concordância', description: 'Concordância verbal e nominal' },
      { name: 'Tempo verbal', description: 'Uso correto dos tempos verbais' },
    ],
  },
  it: {
    name: 'الإيطالية',
    nameEn: 'Italiano',
    rtl: false,
    dictionary: {
      'il': 'il',
      'la': 'la',
      'lo': 'lo',
      'i': 'i',
      'le': 'le',
      'un': 'un',
      'una': 'una',
      'è': 'è',
      'sono': 'sono',
    },
    commonErrors: [
      { pattern: /\b  +/g, correction: ' ', type: 'Doppio spazio', explanation: 'Rimuovere gli spazi aggiuntivi' },
      { pattern: /\bpo\s/gi, correction: 'po\' ', type: 'Ortografia', explanation: 'Usare l\'apostrofo in po\'' },
      { pattern: /\bperchè\b/gi, correction: 'perché', type: 'Ortografia', explanation: 'Accento corretto: perché' },
      { pattern: /\bpò\b/gi, correction: 'po\'', type: 'Ortografia', explanation: 'Apostrofo richiesto: po\'' },
    ],
    grammarRules: [
      { name: 'Concordanza', description: 'Sostantivo e aggettivo concordano in genere e numero' },
      { name: 'Verbi', description: 'Coniugazione corretta dei verbi' },
    ],
  },
  hi: {
    name: 'الهندية',
    nameEn: 'हिन्दी',
    rtl: false,
    dictionary: {
      'है': 'है',
      'हैं': 'हैं',
      'था': 'था',
      'थी': 'थी',
      'और': 'और',
      'का': 'का',
      'की': 'की',
      'के': 'के',
      'में': 'में',
      'से': 'से',
    },
    commonErrors: [
      { pattern: /  +/g, correction: ' ', type: 'अतिरिक्त रिक्त स्थान', explanation: 'अतिरिक्त रिक्त स्थान हटाएं' },
    ],
    grammarRules: [
      { name: 'कारक', description: 'संज्ञा के साथ सही कारक का प्रयोग' },
      { name: 'क्रिया', description: 'क्रिया की सही रूप' },
    ],
  },
  ko: {
    name: 'الكورية',
    nameEn: '한국어',
    rtl: false,
    dictionary: {
      '은': '은',
      '는': '는',
      '이': '이',
      '가': '가',
      '을': '을',
      '를': '를',
      '에': '에',
      '와': '와',
      '과': '과',
    },
    commonErrors: [
      { pattern: /  +/g, correction: ' ', type: '이중 공백', explanation: '추가 공백 제거' },
    ],
    grammarRules: [
      { name: '조사', description: '올바른 조사 사용' },
      { name: '존댓말', description: '적절한 존댓말 사용' },
    ],
  },
};

interface GrammarError {
  original: string;
  corrected: string;
  type: string;
  explanation: string;
  position: { start: number; end: number };
  context: string;
}

function analyzeText(text: string, language: string): {
  correctedText: string;
  errors: GrammarError[];
  wordCount: number;
  characterCount: number;
  sentenceCount: number;
} {
  const config = languageConfigs[language] || languageConfigs['ar'];
  let correctedText = text;
  const errors: GrammarError[] = [];

  // Apply each error pattern
  for (const errorRule of config.commonErrors) {
    let match;
    const regex = new RegExp(errorRule.pattern.source, errorRule.pattern.flags);
    
    while ((match = regex.exec(text)) !== null) {
      const originalWord = match[0];
      const correctedWord = errorRule.correction;
      
      if (originalWord !== correctedWord) {
        errors.push({
          original: originalWord,
          corrected: correctedWord,
          type: errorRule.type,
          explanation: errorRule.explanation,
          position: { start: match.index, end: match.index + originalWord.length },
          context: text.substring(Math.max(0, match.index - 20), Math.min(text.length, match.index + originalWord.length + 20)),
        });
      }
    }
    
    // Apply correction
    correctedText = correctedText.replace(errorRule.pattern, errorRule.correction);
  }

  // Remove duplicate errors
  const uniqueErrors = errors.filter((error, index, self) =>
    index === self.findIndex((e) => e.original === error.original && e.corrected === error.corrected)
  );

  // Calculate stats
  const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
  const characterCount = text.length;
  const sentenceCount = text.split(/[.!?؟。]+/).filter(s => s.trim().length > 0).length;

  return {
    correctedText,
    errors: uniqueErrors,
    wordCount,
    characterCount,
    sentenceCount,
  };
}

async function analyzeWithAI(text: string, language: string) {
  try {
    const zai = await ZAI.create();
    const config = languageConfigs[language] || languageConfigs['ar'];
    
    const prompt = `You are a professional grammar and spelling checker for ${config.nameEn} language. 

Analyze the following text and identify ALL grammar, spelling, punctuation, and style errors.

Text to analyze:
"""
${text}
"""

For each error found, provide:
1. The original incorrect text
2. The corrected version
3. The type of error (spelling, grammar, punctuation, style, etc.)
4. A brief explanation in ${config.rtl ? 'Arabic' : 'English'}

Return a JSON array of errors in this format:
[
  {
    "original": "the incorrect text",
    "corrected": "the corrected text",
    "type": "error type",
    "explanation": "brief explanation"
  }
]

If no errors are found, return an empty array: []

Only return the JSON array, no other text.`;

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a professional grammar checker. You only respond with valid JSON arrays.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 2000,
    });

    const responseText = completion.choices[0]?.message?.content || '[]';
    
    // Extract JSON array
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    return [];
  } catch (error) {
    console.error('AI analysis error:', error);
    return [];
  }
}

export async function POST(request: NextRequest) {
  try {
    const { text, language = 'ar', useAI = true } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json({ 
        error: 'النص مطلوب',
        message: 'يرجى إدخال النص للتدقيق' 
      }, { status: 400 });
    }

    if (text.trim().length === 0) {
      return NextResponse.json({ 
        error: 'نص فارغ',
        message: 'يرجى إدخال نص للتدقيق' 
      }, { status: 400 });
    }

    // Get language config
    const config = languageConfigs[language] || languageConfigs['ar'];
    
    // Local analysis
    const localResult = analyzeText(text, language);
    let allErrors = [...localResult.errors];

    // AI-powered analysis for more comprehensive results
    if (useAI && text.length < 5000) {
      try {
        const aiErrors = await analyzeWithAI(text, language);
        
        // Merge AI errors with local errors (avoid duplicates)
        for (const aiError of aiErrors) {
          const exists = allErrors.some(
            (e) => e.original.toLowerCase() === aiError.original.toLowerCase() ||
                   e.corrected.toLowerCase() === aiError.corrected.toLowerCase()
          );
          
          if (!exists && aiError.original && aiError.corrected) {
            const position = text.indexOf(aiError.original);
            allErrors.push({
              ...aiError,
              position: { 
                start: position >= 0 ? position : 0, 
                end: position >= 0 ? position + aiError.original.length : aiError.original.length 
              },
              context: position >= 0 
                ? text.substring(Math.max(0, position - 20), Math.min(text.length, position + aiError.original.length + 20))
                : aiError.original,
            });
          }
        }
      } catch (aiError) {
        console.error('AI enhancement failed, using local results only:', aiError);
      }
    }

    // Build corrected text from all errors
    let finalCorrectedText = text;
    for (const error of allErrors) {
      finalCorrectedText = finalCorrectedText.replace(error.original, error.corrected);
    }

    // Calculate score
    const errorPenalty = allErrors.length * 3;
    const score = Math.max(0, Math.min(100, 100 - errorPenalty));

    // Categorize errors
    const errorsByType: Record<string, typeof allErrors> = {};
    for (const error of allErrors) {
      const type = error.type || 'أخرى';
      if (!errorsByType[type]) {
        errorsByType[type] = [];
      }
      errorsByType[type].push(error);
    }

    return NextResponse.json({
      success: true,
      originalText: text,
      correctedText: finalCorrectedText,
      errors: allErrors,
      errorsByType,
      errorCount: allErrors.length,
      wordCount: localResult.wordCount,
      characterCount: localResult.characterCount,
      sentenceCount: localResult.sentenceCount,
      score,
      language: {
        code: language,
        name: config.name,
        nameEn: config.nameEn,
        rtl: config.rtl,
      },
      grammarRules: config.grammarRules,
    });

  } catch (error: any) {
    console.error('Grammar check error:', error);
    return NextResponse.json({
      success: false,
      error: 'حدث خطأ أثناء التدقيق اللغوي',
      message: error.message || 'يرجى المحاولة مرة أخرى',
    }, { status: 500 });
  }
}

// GET endpoint to list supported languages
export async function GET() {
  const languages = Object.entries(languageConfigs).map(([code, config]) => ({
    code,
    name: config.name,
    nameEn: config.nameEn,
    rtl: config.rtl,
    rulesCount: config.commonErrors.length,
    grammarRulesCount: config.grammarRules.length,
  }));

  return NextResponse.json({
    success: true,
    languages,
    totalLanguages: languages.length,
  });
}
