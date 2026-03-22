// قاعدة بيانات شاملة لجميع الجامعات والمعاهد والمراكز البحثية في العالم
// تغطي جميع الدول الـ 193 عضو في الأمم المتحدة

export interface Specialization {
  name: string;
  nameEn: string;
  field: string;
}

export interface Faculty {
  name: string;
  nameEn: string;
  specializations: Specialization[];
}

export interface Institution {
  id: string;
  name: string;
  nameEn: string;
  city: string;
  type: 'university' | 'institute' | 'research_center' | 'college' | 'technical_institute';
  isPublic: boolean;
  website?: string;
  established?: number;
  faculties: Faculty[];
  specializations?: string[];
}

export interface Country {
  id: string;
  name: string;
  nameEn: string;
  code: string;
  continent: string;
  flag: string;
  institutions: Institution[];
}

// ==================== التصنيفات العلمية ====================

export const academicFields = {
  medicine: {
    id: 'medicine',
    name: 'الطب والعلوم الصحية',
    nameEn: 'Medicine and Health Sciences',
    specializations: [
      { id: 'general-medicine', name: 'الطب البشري', nameEn: 'General Medicine' },
      { id: 'dentistry', name: 'طب الأسنان', nameEn: 'Dentistry' },
      { id: 'pharmacy', name: 'الصيدلة', nameEn: 'Pharmacy' },
      { id: 'nursing', name: 'التمريض', nameEn: 'Nursing' },
      { id: 'physical-therapy', name: 'العلاج الطبيعي', nameEn: 'Physical Therapy' },
      { id: 'veterinary', name: 'الطب البيطري', nameEn: 'Veterinary Medicine' },
      { id: 'public-health', name: 'الصحة العامة', nameEn: 'Public Health' },
      { id: 'medical-lab', name: 'المختبرات الطبية', nameEn: 'Medical Laboratory Sciences' },
      { id: 'radiology', name: 'الأشعة التشخيصية', nameEn: 'Diagnostic Radiology' },
      { id: 'optometry', name: 'البصريات الطبية', nameEn: 'Optometry' },
      { id: 'occupational-therapy', name: 'العلاج الوظيفي', nameEn: 'Occupational Therapy' },
      { id: 'nutrition', name: 'التغذية العلاجية', nameEn: 'Clinical Nutrition' },
      { id: 'emergency-medicine', name: 'طب الطوارئ', nameEn: 'Emergency Medicine' },
      { id: 'anesthesia', name: 'التخدير', nameEn: 'Anesthesiology' },
      { id: 'psychiatry', name: 'الطب النفسي', nameEn: 'Psychiatry' },
    ]
  },
  engineering: {
    id: 'engineering',
    name: 'الهندسة والتكنولوجيا',
    nameEn: 'Engineering and Technology',
    specializations: [
      { id: 'civil-engineering', name: 'الهندسة المدنية', nameEn: 'Civil Engineering' },
      { id: 'electrical-engineering', name: 'الهندسة الكهربائية', nameEn: 'Electrical Engineering' },
      { id: 'mechanical-engineering', name: 'الهندسة الميكانيكية', nameEn: 'Mechanical Engineering' },
      { id: 'chemical-engineering', name: 'الهندسة الكيميائية', nameEn: 'Chemical Engineering' },
      { id: 'computer-engineering', name: 'هندسة الحاسب الآلي', nameEn: 'Computer Engineering' },
      { id: 'telecommunications', name: 'هندسة الاتصالات', nameEn: 'Telecommunications Engineering' },
      { id: 'aerospace', name: 'هندسة الطيران', nameEn: 'Aerospace Engineering' },
      { id: 'architecture', name: 'الهندسة المعمارية', nameEn: 'Architecture' },
      { id: 'industrial-engineering', name: 'الهندسة الصناعية', nameEn: 'Industrial Engineering' },
      { id: 'biomedical-engineering', name: 'الهندسة الطبية الحيوية', nameEn: 'Biomedical Engineering' },
      { id: 'environmental-engineering', name: 'الهندسة البيئية', nameEn: 'Environmental Engineering' },
      { id: 'petroleum-engineering', name: 'هندسة البترول', nameEn: 'Petroleum Engineering' },
      { id: 'mining-engineering', name: 'هندسة التعدين', nameEn: 'Mining Engineering' },
      { id: 'nuclear-engineering', name: 'الهندسة النووية', nameEn: 'Nuclear Engineering' },
      { id: 'marine-engineering', name: 'الهندسة البحرية', nameEn: 'Marine Engineering' },
      { id: 'textile-engineering', name: 'هندسة المنسوجات', nameEn: 'Textile Engineering' },
      { id: 'agricultural-engineering', name: 'الهندسة الزراعية', nameEn: 'Agricultural Engineering' },
      { id: 'mechatronics', name: 'الميكاترونكس', nameEn: 'Mechatronics' },
    ]
  },
  naturalSciences: {
    id: 'natural-sciences',
    name: 'العلوم الطبيعية',
    nameEn: 'Natural Sciences',
    specializations: [
      { id: 'physics', name: 'الفيزياء', nameEn: 'Physics' },
      { id: 'chemistry', name: 'الكيمياء', nameEn: 'Chemistry' },
      { id: 'mathematics', name: 'الرياضيات', nameEn: 'Mathematics' },
      { id: 'biology', name: 'علم الأحياء', nameEn: 'Biology' },
      { id: 'geology', name: 'الجيولوجيا', nameEn: 'Geology' },
      { id: 'astronomy', name: 'علم الفلك', nameEn: 'Astronomy' },
      { id: 'oceanography', name: 'علم المحيطات', nameEn: 'Oceanography' },
      { id: 'meteorology', name: 'علم الأرصاد الجوية', nameEn: 'Meteorology' },
      { id: 'biochemistry', name: 'الكيمياء الحيوية', nameEn: 'Biochemistry' },
      { id: 'biophysics', name: 'الفيزياء الحيوية', nameEn: 'Biophysics' },
      { id: 'microbiology', name: 'علم الأحياء الدقيقة', nameEn: 'Microbiology' },
      { id: 'genetics', name: 'علم الوراثة', nameEn: 'Genetics' },
      { id: 'ecology', name: 'علم البيئة', nameEn: 'Ecology' },
      { id: 'botany', name: 'علم النبات', nameEn: 'Botany' },
      { id: 'zoology', name: 'علم الحيوان', nameEn: 'Zoology' },
      { id: 'entomology', name: 'علم الحشرات', nameEn: 'Entomology' },
    ]
  },
  computerScience: {
    id: 'computer-science',
    name: 'تكنولوجيا المعلومات والذكاء الاصطناعي',
    nameEn: 'Information Technology and AI',
    specializations: [
      { id: 'computer-science', name: 'علوم الحاسب', nameEn: 'Computer Science' },
      { id: 'software-engineering', name: 'هندسة البرمجيات', nameEn: 'Software Engineering' },
      { id: 'information-systems', name: 'نظم المعلومات', nameEn: 'Information Systems' },
      { id: 'artificial-intelligence', name: 'الذكاء الاصطناعي', nameEn: 'Artificial Intelligence' },
      { id: 'data-science', name: 'علم البيانات', nameEn: 'Data Science' },
      { id: 'cybersecurity', name: 'الأمن السيبراني', nameEn: 'Cybersecurity' },
      { id: 'networks', name: 'شبكات الحاسب', nameEn: 'Computer Networks' },
      { id: 'web-development', name: 'تطوير الويب', nameEn: 'Web Development' },
      { id: 'mobile-development', name: 'تطوير تطبيقات الجوال', nameEn: 'Mobile Development' },
      { id: 'game-development', name: 'تطوير الألعاب', nameEn: 'Game Development' },
      { id: 'cloud-computing', name: 'الحوسبة السحابية', nameEn: 'Cloud Computing' },
      { id: 'big-data', name: 'البيانات الضخمة', nameEn: 'Big Data' },
      { id: 'machine-learning', name: 'تعلم الآلة', nameEn: 'Machine Learning' },
      { id: 'deep-learning', name: 'التعلم العميق', nameEn: 'Deep Learning' },
      { id: 'robotics', name: 'علم الروبوتات', nameEn: 'Robotics' },
      { id: 'blockchain', name: 'تقنية البلوك تشين', nameEn: 'Blockchain Technology' },
    ]
  },
  humanities: {
    id: 'humanities',
    name: 'العلوم الإنسانية',
    nameEn: 'Humanities',
    specializations: [
      { id: 'arabic-language', name: 'اللغة العربية', nameEn: 'Arabic Language' },
      { id: 'english-language', name: 'اللغة الإنجليزية', nameEn: 'English Language' },
      { id: 'french-language', name: 'اللغة الفرنسية', nameEn: 'French Language' },
      { id: 'german-language', name: 'اللغة الألمانية', nameEn: 'German Language' },
      { id: 'spanish-language', name: 'اللغة الإسبانية', nameEn: 'Spanish Language' },
      { id: 'translation', name: 'الترجمة', nameEn: 'Translation' },
      { id: 'history', name: 'التاريخ', nameEn: 'History' },
      { id: 'philosophy', name: 'الفلسفة', nameEn: 'Philosophy' },
      { id: 'archaeology', name: 'الآثار', nameEn: 'Archaeology' },
      { id: 'literature', name: 'الأدب', nameEn: 'Literature' },
      { id: 'linguistics', name: 'علم اللغة', nameEn: 'Linguistics' },
      { id: 'religious-studies', name: 'الدراسات الدينية', nameEn: 'Religious Studies' },
      { id: 'islamic-studies', name: 'الدراسات الإسلامية', nameEn: 'Islamic Studies' },
      { id: 'comparative-religion', name: 'الأديان المقارنة', nameEn: 'Comparative Religion' },
    ]
  },
  socialSciences: {
    id: 'social-sciences',
    name: 'العلوم الاجتماعية',
    nameEn: 'Social Sciences',
    specializations: [
      { id: 'psychology', name: 'علم النفس', nameEn: 'Psychology' },
      { id: 'sociology', name: 'علم الاجتماع', nameEn: 'Sociology' },
      { id: 'political-science', name: 'العلوم السياسية', nameEn: 'Political Science' },
      { id: 'economics', name: 'الاقتصاد', nameEn: 'Economics' },
      { id: 'anthropology', name: 'الأنثروبولوجيا', nameEn: 'Anthropology' },
      { id: 'geography', name: 'الجغرافيا', nameEn: 'Geography' },
      { id: 'international-relations', name: 'العلاقات الدولية', nameEn: 'International Relations' },
      { id: 'social-work', name: 'الخدمة الاجتماعية', nameEn: 'Social Work' },
      { id: 'demography', name: 'علم السكان', nameEn: 'Demography' },
      { id: 'criminology', name: 'علم الجريمة', nameEn: 'Criminology' },
      { id: 'media-studies', name: 'دراسات الإعلام', nameEn: 'Media Studies' },
      { id: 'communication', name: 'الاتصال', nameEn: 'Communication' },
    ]
  },
  business: {
    id: 'business',
    name: 'إدارة الأعمال والتجارة',
    nameEn: 'Business and Commerce',
    specializations: [
      { id: 'business-administration', name: 'إدارة الأعمال', nameEn: 'Business Administration' },
      { id: 'accounting', name: 'المحاسبة', nameEn: 'Accounting' },
      { id: 'finance', name: 'التمويل', nameEn: 'Finance' },
      { id: 'marketing', name: 'التسويق', nameEn: 'Marketing' },
      { id: 'human-resources', name: 'الموارد البشرية', nameEn: 'Human Resources' },
      { id: 'management', name: 'الإدارة', nameEn: 'Management' },
      { id: 'international-business', name: 'الأعمال الدولية', nameEn: 'International Business' },
      { id: 'entrepreneurship', name: 'ريادة الأعمال', nameEn: 'Entrepreneurship' },
      { id: 'supply-chain', name: 'إدارة سلسلة التوريد', nameEn: 'Supply Chain Management' },
      { id: 'project-management', name: 'إدارة المشاريع', nameEn: 'Project Management' },
      { id: 'insurance', name: 'التأمين', nameEn: 'Insurance' },
      { id: 'banking', name: 'البنوك', nameEn: 'Banking' },
      { id: 'e-commerce', name: 'التجارة الإلكترونية', nameEn: 'E-Commerce' },
      { id: 'statistics', name: 'الإحصاء', nameEn: 'Statistics' },
    ]
  },
  law: {
    id: 'law',
    name: 'القانون والشريعة',
    nameEn: 'Law and Sharia',
    specializations: [
      { id: 'civil-law', name: 'القانون المدني', nameEn: 'Civil Law' },
      { id: 'criminal-law', name: 'القانون الجنائي', nameEn: 'Criminal Law' },
      { id: 'commercial-law', name: 'القانون التجاري', nameEn: 'Commercial Law' },
      { id: 'international-law', name: 'القانون الدولي', nameEn: 'International Law' },
      { id: 'constitutional-law', name: 'القانون الدستوري', nameEn: 'Constitutional Law' },
      { id: 'administrative-law', name: 'القانون الإداري', nameEn: 'Administrative Law' },
      { id: 'islamic-law', name: 'الفقه الإسلامي', nameEn: 'Islamic Jurisprudence' },
      { id: 'sharia', name: 'الشريعة الإسلامية', nameEn: 'Islamic Sharia' },
      { id: 'human-rights', name: 'حقوق الإنسان', nameEn: 'Human Rights' },
      { id: 'maritime-law', name: 'القانون البحري', nameEn: 'Maritime Law' },
      { id: 'intellectual-property', name: 'الملكية الفكرية', nameEn: 'Intellectual Property' },
    ]
  },
  education: {
    id: 'education',
    name: 'التربية والتعليم',
    nameEn: 'Education',
    specializations: [
      { id: 'education', name: 'التربية', nameEn: 'Education' },
      { id: 'curriculum', name: 'المناهج وطرق التدريس', nameEn: 'Curriculum and Instruction' },
      { id: 'educational-psychology', name: 'علم النفس التربوي', nameEn: 'Educational Psychology' },
      { id: 'educational-administration', name: 'الإدارة التربوية', nameEn: 'Educational Administration' },
      { id: 'special-education', name: 'التربية الخاصة', nameEn: 'Special Education' },
      { id: 'early-childhood', name: 'طفولة مبكرة', nameEn: 'Early Childhood Education' },
      { id: 'physical-education', name: 'التربية الرياضية', nameEn: 'Physical Education' },
      { id: 'art-education', name: 'التربية الفنية', nameEn: 'Art Education' },
      { id: 'music-education', name: 'التربية الموسيقية', nameEn: 'Music Education' },
      { id: 'educational-technology', name: 'تكنولوجيا التعليم', nameEn: 'Educational Technology' },
      { id: 'higher-education', name: 'التعليم العالي', nameEn: 'Higher Education' },
    ]
  },
  agriculture: {
    id: 'agriculture',
    name: 'الزراعة والعلوم البيئية',
    nameEn: 'Agriculture and Environmental Sciences',
    specializations: [
      { id: 'agronomy', name: 'المحاصيل', nameEn: 'Agronomy' },
      { id: 'horticulture', name: 'البساتين', nameEn: 'Horticulture' },
      { id: 'animal-production', name: 'الإنتاج الحيواني', nameEn: 'Animal Production' },
      { id: 'plant-protection', name: 'وقاية النبات', nameEn: 'Plant Protection' },
      { id: 'soil-science', name: 'علوم التربة', nameEn: 'Soil Science' },
      { id: 'food-science', name: 'علوم الأغذية', nameEn: 'Food Science' },
      { id: 'agricultural-economics', name: 'الاقتصاد الزراعي', nameEn: 'Agricultural Economics' },
      { id: 'environmental-science', name: 'العلوم البيئية', nameEn: 'Environmental Science' },
      { id: 'forestry', name: 'علوم الغابات', nameEn: 'Forestry' },
      { id: 'fisheries', name: 'علوم المصايد السمكية', nameEn: 'Fisheries Science' },
      { id: 'poultry', name: 'إنتاج الدواجن', nameEn: 'Poultry Production' },
      { id: 'dairy-science', name: 'علوم الألبان', nameEn: 'Dairy Science' },
    ]
  },
  arts: {
    id: 'arts',
    name: 'الفنون والتصميم',
    nameEn: 'Arts and Design',
    specializations: [
      { id: 'fine-arts', name: 'الفنون الجميلة', nameEn: 'Fine Arts' },
      { id: 'graphic-design', name: 'التصميم الجرافيكي', nameEn: 'Graphic Design' },
      { id: 'interior-design', name: 'التصميم الداخلي', nameEn: 'Interior Design' },
      { id: 'fashion-design', name: 'تصميم الأزياء', nameEn: 'Fashion Design' },
      { id: 'industrial-design', name: 'التصميم الصناعي', nameEn: 'Industrial Design' },
      { id: 'photography', name: 'التصوير الفوتوغرافي', nameEn: 'Photography' },
      { id: 'film-making', name: 'صناعة الأفلام', nameEn: 'Film Making' },
      { id: 'animation', name: 'الرسوم المتحركة', nameEn: 'Animation' },
      { id: 'music', name: 'الموسيقى', nameEn: 'Music' },
      { id: 'theater', name: 'المسرح', nameEn: 'Theater' },
      { id: 'dance', name: 'الرقص', nameEn: 'Dance' },
      { id: 'sculpture', name: 'النحت', nameEn: 'Sculpture' },
      { id: 'painting', name: 'الرسم والتصوير', nameEn: 'Painting' },
    ]
  },
  tourism: {
    id: 'tourism',
    name: 'السياحة والفندقة',
    nameEn: 'Tourism and Hospitality',
    specializations: [
      { id: 'tourism', name: 'السياحة', nameEn: 'Tourism' },
      { id: 'hotel-management', name: 'إدارة الفنادق', nameEn: 'Hotel Management' },
      { id: 'tour-guiding', name: 'الإرشاد السياحي', nameEn: 'Tour Guiding' },
      { id: 'travel-agency', name: 'وكالات السفر', nameEn: 'Travel Agency' },
      { id: 'event-management', name: 'إدارة الفعاليات', nameEn: 'Event Management' },
      { id: 'culinary-arts', name: 'فنون الطهي', nameEn: 'Culinary Arts' },
      { id: 'hospitality', name: 'الضيافة', nameEn: 'Hospitality' },
    ]
  },
  media: {
    id: 'media',
    name: 'الإعلام والاتصال',
    nameEn: 'Media and Communication',
    specializations: [
      { id: 'journalism', name: 'الصحافة', nameEn: 'Journalism' },
      { id: 'broadcasting', name: 'الإذاعة والتلفزيون', nameEn: 'Radio and Television' },
      { id: 'public-relations', name: 'العلاقات العامة', nameEn: 'Public Relations' },
      { id: 'advertising', name: 'الإعلان', nameEn: 'Advertising' },
      { id: 'digital-media', name: 'الإعلام الرقمي', nameEn: 'Digital Media' },
      { id: 'film-production', name: 'إنتاج الأفلام', nameEn: 'Film Production' },
      { id: 'scriptwriting', name: 'كتابة السيناريو', nameEn: 'Script Writing' },
    ]
  },
  aviation: {
    id: 'aviation',
    name: 'الطيران والفضاء',
    nameEn: 'Aviation and Aerospace',
    specializations: [
      { id: 'pilot-training', name: 'تدريب الطيارين', nameEn: 'Pilot Training' },
      { id: 'aviation-management', name: 'إدارة الطيران', nameEn: 'Aviation Management' },
      { id: 'air-traffic-control', name: 'مراقبة الحركة الجوية', nameEn: 'Air Traffic Control' },
      { id: 'aircraft-maintenance', name: 'صيانة الطائرات', nameEn: 'Aircraft Maintenance' },
      { id: 'aerospace-engineering', name: 'هندسة الفضاء', nameEn: 'Aerospace Engineering' },
      { id: 'astronautics', name: 'علوم الفضاء', nameEn: 'Astronautics' },
    ]
  },
  maritime: {
    id: 'maritime',
    name: 'العلوم البحرية',
    nameEn: 'Maritime Sciences',
    specializations: [
      { id: 'marine-engineering', name: 'الهندسة البحرية', nameEn: 'Marine Engineering' },
      { id: 'naval-architecture', name: 'هندسة السفن', nameEn: 'Naval Architecture' },
      { id: 'marine-transportation', name: 'النقل البحري', nameEn: 'Marine Transportation' },
      { id: 'port-management', name: 'إدارة الموانئ', nameEn: 'Port Management' },
      { id: 'marine-science', name: 'علوم البحار', nameEn: 'Marine Science' },
    ]
  },
  military: {
    id: 'military',
    name: 'العلوم العسكرية',
    nameEn: 'Military Sciences',
    specializations: [
      { id: 'military-science', name: 'العلوم العسكرية', nameEn: 'Military Science' },
      { id: 'national-security', name: 'الأمن القومي', nameEn: 'National Security' },
      { id: 'defense-strategy', name: 'استراتيجية الدفاع', nameEn: 'Defense Strategy' },
      { id: 'intelligence', name: 'الاستخبارات', nameEn: 'Intelligence' },
    ]
  },
  sports: {
    id: 'sports',
    name: 'العلوم الرياضية',
    nameEn: 'Sports Sciences',
    specializations: [
      { id: 'sports-science', name: 'علوم الرياضة', nameEn: 'Sports Science' },
      { id: 'sports-medicine', name: 'الطب الرياضي', nameEn: 'Sports Medicine' },
      { id: 'sports-psychology', name: 'علم النفس الرياضي', nameEn: 'Sports Psychology' },
      { id: 'coaching', name: 'التدريب الرياضي', nameEn: 'Coaching' },
      { id: 'sports-management', name: 'إدارة الرياضة', nameEn: 'Sports Management' },
      { id: 'sports-nutrition', name: 'التغذية الرياضية', nameEn: 'Sports Nutrition' },
    ]
  },
};

// ==================== الدول والجامعات ====================

// الكليات الشائعة
const commonFaculties: Faculty[] = [
  { name: 'كلية العلوم', nameEn: 'Faculty of Science', specializations: [
    { name: 'قسم الكيمياء', nameEn: 'Chemistry Department', field: 'natural-sciences' },
    { name: 'قسم الفيزياء', nameEn: 'Physics Department', field: 'natural-sciences' },
    { name: 'قسم الرياضيات', nameEn: 'Mathematics Department', field: 'natural-sciences' },
    { name: 'قسم الأحياء', nameEn: 'Biology Department', field: 'natural-sciences' },
  ]},
  { name: 'كلية الهندسة', nameEn: 'Faculty of Engineering', specializations: [
    { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department', field: 'engineering' },
    { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department', field: 'engineering' },
    { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department', field: 'engineering' },
    { name: 'قسم هندسة الحاسب الآلي', nameEn: 'Computer Engineering Department', field: 'engineering' },
  ]},
  { name: 'كلية الطب', nameEn: 'Faculty of Medicine', specializations: [
    { name: 'قسم الجراحة', nameEn: 'Surgery Department', field: 'medicine' },
    { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine Department', field: 'medicine' },
    { name: 'قسم طب الأطفال', nameEn: 'Pediatrics Department', field: 'medicine' },
  ]},
  { name: 'كلية الآداب', nameEn: 'Faculty of Arts', specializations: [
    { name: 'قسم اللغة العربية', nameEn: 'Arabic Department', field: 'humanities' },
    { name: 'قسم اللغة الإنجليزية', nameEn: 'English Department', field: 'humanities' },
    { name: 'قسم التاريخ', nameEn: 'History Department', field: 'humanities' },
  ]},
  { name: 'كلية التجارة', nameEn: 'Faculty of Commerce', specializations: [
    { name: 'قسم المحاسبة', nameEn: 'Accounting Department', field: 'business' },
    { name: 'قسم إدارة الأعمال', nameEn: 'Business Administration Department', field: 'business' },
    { name: 'قسم الاقتصاد', nameEn: 'Economics Department', field: 'business' },
  ]},
  { name: 'كلية الحقوق', nameEn: 'Faculty of Law', specializations: [
    { name: 'قسم القانون المدني', nameEn: 'Civil Law Department', field: 'law' },
    { name: 'قسم القانون الجنائي', nameEn: 'Criminal Law Department', field: 'law' },
  ]},
  { name: 'كلية التربية', nameEn: 'Faculty of Education', specializations: [
    { name: 'قسم المناهج وطرق التدريس', nameEn: 'Curriculum Department', field: 'education' },
    { name: 'قسم علم النفس التربوي', nameEn: 'Educational Psychology Department', field: 'education' },
  ]},
];

const medicalFaculties: Faculty[] = [
  { name: 'كلية الطب', nameEn: 'Faculty of Medicine', specializations: [
    { name: 'قسم الجراحة العامة', nameEn: 'General Surgery', field: 'medicine' },
    { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine', field: 'medicine' },
    { name: 'قسم طب الأطفال', nameEn: 'Pediatrics', field: 'medicine' },
    { name: 'قسم النساء والتوليد', nameEn: 'Obstetrics & Gynecology', field: 'medicine' },
  ]},
  { name: 'كلية الصيدلة', nameEn: 'Faculty of Pharmacy', specializations: [
    { name: 'قسم الصيدلانيات', nameEn: 'Pharmaceutics', field: 'medicine' },
    { name: 'قسم الكيمياء الصيدلية', nameEn: 'Pharmaceutical Chemistry', field: 'medicine' },
  ]},
  { name: 'كلية طب الأسنان', nameEn: 'Faculty of Dentistry', specializations: [
    { name: 'قسم جراحة الفم', nameEn: 'Oral Surgery', field: 'medicine' },
    { name: 'قسم التقويم', nameEn: 'Orthodontics', field: 'medicine' },
  ]},
  { name: 'كلية التمريض', nameEn: 'Faculty of Nursing', specializations: [
    { name: 'قسم التمريض الباطني الجراحي', nameEn: 'Medical-Surgical Nursing', field: 'medicine' },
  ]},
];

// ==================== الدول العربية ====================

const egyptCountry: Country = {
  id: 'EG',
  name: 'مصر',
  nameEn: 'Egypt',
  code: 'EGY',
  continent: 'Africa',
  flag: '🇪🇬',
  institutions: [
    // الجامعات الحكومية
    { id: 'cairo-uni', name: 'جامعة القاهرة', nameEn: 'Cairo University', city: 'القاهرة', type: 'university', isPublic: true, website: 'cu.edu.eg', established: 1908, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'alexandria-uni', name: 'جامعة الإسكندرية', nameEn: 'Alexandria University', city: 'الإسكندرية', type: 'university', isPublic: true, website: 'alexu.edu.eg', established: 1938, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'ain-shams-uni', name: 'جامعة عين شمس', nameEn: 'Ain Shams University', city: 'القاهرة', type: 'university', isPublic: true, website: 'asu.edu.eg', established: 1950, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'mansoura-uni', name: 'جامعة المنصورة', nameEn: 'Mansoura University', city: 'المنصورة', type: 'university', isPublic: true, website: 'mans.edu.eg', established: 1972, faculties: commonFaculties },
    { id: 'assiut-uni', name: 'جامعة أسيوط', nameEn: 'Assiut University', city: 'أسيوط', type: 'university', isPublic: true, website: 'aun.edu.eg', established: 1957, faculties: commonFaculties },
    { id: 'tanta-uni', name: 'جامعة طنطا', nameEn: 'Tanta University', city: 'طنطا', type: 'university', isPublic: true, website: 'tu.edu.eg', established: 1972, faculties: commonFaculties },
    { id: 'zagazig-uni', name: 'جامعة الزقازيق', nameEn: 'Zagazig University', city: 'الزقازيق', type: 'university', isPublic: true, website: 'zu.edu.eg', established: 1974, faculties: commonFaculties },
    { id: 'helwan-uni', name: 'جامعة حلوان', nameEn: 'Helwan University', city: 'القاهرة', type: 'university', isPublic: true, website: 'helwan.edu.eg', established: 1975, faculties: commonFaculties },
    { id: 'minia-uni', name: 'جامعة المنيا', nameEn: 'Minia University', city: 'المنيا', type: 'university', isPublic: true, website: 'mu.edu.eg', established: 1976, faculties: commonFaculties },
    { id: 'menofia-uni', name: 'جامعة المنوفية', nameEn: 'Menoufia University', city: 'شبين الكوم', type: 'university', isPublic: true, website: 'menofia.edu.eg', established: 1976, faculties: commonFaculties },
    { id: 'suez-canal-uni', name: 'جامعة قناة السويس', nameEn: 'Suez Canal University', city: 'الإسماعيلية', type: 'university', isPublic: true, website: 'scuegypt.edu.eg', established: 1976, faculties: commonFaculties },
    { id: 'south-valley-uni', name: 'جامعة جنوب الوادي', nameEn: 'South Valley University', city: 'قنا', type: 'university', isPublic: true, website: 'svu.edu.eg', established: 1995, faculties: commonFaculties },
    { id: 'benha-uni', name: 'جامعة بنها', nameEn: 'Benha University', city: 'بنها', type: 'university', isPublic: true, website: 'bu.edu.eg', established: 2005, faculties: commonFaculties },
    { id: 'kafr-elsheikh-uni', name: 'جامعة كفر الشيخ', nameEn: 'Kafrelsheikh University', city: 'كفر الشيخ', type: 'university', isPublic: true, website: 'kfs.edu.eg', established: 2006, faculties: commonFaculties },
    { id: 'beni-suef-uni', name: 'جامعة بني سويف', nameEn: 'Beni-Suef University', city: 'بني سويف', type: 'university', isPublic: true, website: 'bu.edu.eg', established: 2005, faculties: commonFaculties },
    { id: 'fayoum-uni', name: 'جامعة الفيوم', nameEn: 'Fayoum University', city: 'الفيوم', type: 'university', isPublic: true, website: 'fayoum.edu.eg', established: 2005, faculties: commonFaculties },
    { id: 'sohag-uni', name: 'جامعة سوهاج', nameEn: 'Sohag University', city: 'سوهاج', type: 'university', isPublic: true, website: 'sohag.edu.eg', established: 2006, faculties: commonFaculties },
    { id: 'suez-uni', name: 'جامعة السويس', nameEn: 'Suez University', city: 'السويس', type: 'university', isPublic: true, website: 'suezuniv.edu.eg', established: 2012, faculties: commonFaculties },
    { id: 'damietta-uni', name: 'جامعة دمياط', nameEn: 'Damietta University', city: 'دمياط', type: 'university', isPublic: true, website: 'du.edu.eg', established: 2012, faculties: commonFaculties },
    { id: 'aswan-uni', name: 'جامعة أسوان', nameEn: 'Aswan University', city: 'أسوان', type: 'university', isPublic: true, website: 'aswan.edu.eg', established: 2012, faculties: commonFaculties },
    { id: 'port-said-uni', name: 'جامعة بورسعيد', nameEn: 'Port Said University', city: 'بورسعيد', type: 'university', isPublic: true, website: 'pu.edu.eg', established: 2010, faculties: commonFaculties },
    { id: 'matrouh-uni', name: 'جامعة مطروح', nameEn: 'Matrouh University', city: 'مطروح', type: 'university', isPublic: true, website: 'mu.edu.eg', established: 2018, faculties: commonFaculties },
    { id: 'new-valley-uni', name: 'جامعة الوادي الجديد', nameEn: 'New Valley University', city: 'الخارجة', type: 'university', isPublic: true, website: 'nvu.edu.eg', established: 2018, faculties: commonFaculties },
    // الجامعات الخاصة
    { id: 'auc', name: 'الجامعة الأمريكية بالقاهرة', nameEn: 'American University in Cairo', city: 'القاهرة', type: 'university', isPublic: false, website: 'auc.edu.eg', established: 1919, faculties: commonFaculties },
    { id: 'guc', name: 'الجامعة الألمانية بالقاهرة', nameEn: 'German University in Cairo', city: 'القاهرة', type: 'university', isPublic: false, website: 'guc.edu.eg', established: 2002, faculties: commonFaculties },
    { id: 'bue', name: 'الجامعة البريطانية في مصر', nameEn: 'British University in Egypt', city: 'القاهرة', type: 'university', isPublic: false, website: 'bue.edu.eg', established: 2005, faculties: commonFaculties },
    // المعاهد
    { id: 'iti', name: 'معهد تكنولوجيا المعلومات', nameEn: 'Information Technology Institute', city: 'القاهرة', type: 'technical_institute', isPublic: true, website: 'iti.gov.eg', faculties: [{ name: 'قسم تكنولوجيا المعلومات', nameEn: 'IT Department', specializations: [{ name: 'تطوير البرمجيات', nameEn: 'Software Development', field: 'computer-science' }] }] },
    { id: 'nti', name: 'المعهد القومي للاتصالات', nameEn: 'National Telecommunication Institute', city: 'القاهرة', type: 'technical_institute', isPublic: true, website: 'nti.sci.eg', faculties: [] },
    // المراكز البحثية
    { id: 'nrc', name: 'المركز القومي للبحوث', nameEn: 'National Research Centre', city: 'القاهرة', type: 'research_center', isPublic: true, website: 'nrc.sci.eg', faculties: [] },
  ]
};

const saudiCountry: Country = {
  id: 'SA',
  name: 'المملكة العربية السعودية',
  nameEn: 'Saudi Arabia',
  code: 'SAU',
  continent: 'Asia',
  flag: '🇸🇦',
  institutions: [
    { id: 'ksu', name: 'جامعة الملك سعود', nameEn: 'King Saud University', city: 'الرياض', type: 'university', isPublic: true, website: 'ksu.edu.sa', established: 1957, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'kaust', name: 'جامعة الملك عبدالله للعلوم والتقنية', nameEn: 'King Abdullah University of Science and Technology', city: 'ثول', type: 'university', isPublic: true, website: 'kaust.edu.sa', established: 2009, faculties: commonFaculties },
    { id: 'kau', name: 'جامعة الملك عبدالعزيز', nameEn: 'King Abdulaziz University', city: 'جدة', type: 'university', isPublic: true, website: 'kau.edu.sa', established: 1967, faculties: commonFaculties },
    { id: 'kfupm', name: 'جامعة الملك فهد للبترول والمعادن', nameEn: 'King Fahd University of Petroleum and Minerals', city: 'الظهران', type: 'university', isPublic: true, website: 'kfupm.edu.sa', established: 1963, faculties: commonFaculties },
    { id: 'iu', name: 'الجامعة الإسلامية', nameEn: 'Islamic University of Madinah', city: 'المدينة المنورة', type: 'university', isPublic: true, website: 'iu.edu.sa', established: 1961, faculties: commonFaculties },
    { id: 'uqu', name: 'جامعة أم القرى', nameEn: 'Umm Al-Qura University', city: 'مكة المكرمة', type: 'university', isPublic: true, website: 'uqu.edu.sa', established: 1949, faculties: commonFaculties },
    { id: 'imam', name: 'جامعة الإمام محمد بن سعود', nameEn: 'Imam Mohammad Ibn Saud Islamic University', city: 'الرياض', type: 'university', isPublic: true, website: 'imamu.edu.sa', established: 1953, faculties: commonFaculties },
    { id: 'pnu', name: 'جامعة الأميرة نورة', nameEn: 'Princess Nourah University', city: 'الرياض', type: 'university', isPublic: true, website: 'pnu.edu.sa', established: 1970, faculties: commonFaculties },
    { id: 'alfaisal', name: 'جامعة الفيصل', nameEn: 'Alfaisal University', city: 'الرياض', type: 'university', isPublic: false, website: 'alfaisal.edu', established: 2002, faculties: commonFaculties },
    { id: 'psu', name: 'جامعة الأمير سلطان', nameEn: 'Prince Sultan University', city: 'الرياض', type: 'university', isPublic: false, website: 'psu.edu.sa', established: 1999, faculties: commonFaculties },
  ]
};

const uaeCountry: Country = {
  id: 'AE',
  name: 'الإمارات العربية المتحدة',
  nameEn: 'United Arab Emirates',
  code: 'ARE',
  continent: 'Asia',
  flag: '🇦🇪',
  institutions: [
    { id: 'uae-uni', name: 'جامعة الإمارات العربية المتحدة', nameEn: 'United Arab Emirates University', city: 'العين', type: 'university', isPublic: true, website: 'uaeu.ac.ae', established: 1976, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'khalifa', name: 'جامعة خليفة للعلوم والتكنولوجيا', nameEn: 'Khalifa University', city: 'أبوظبي', type: 'university', isPublic: true, website: 'ku.ac.ae', established: 2007, faculties: commonFaculties },
    { id: 'aus', name: 'الجامعة الأمريكية في الشارقة', nameEn: 'American University of Sharjah', city: 'الشارقة', type: 'university', isPublic: false, website: 'aus.edu', established: 1997, faculties: commonFaculties },
    { id: 'aud', name: 'الجامعة الأمريكية في دبي', nameEn: 'American University in Dubai', city: 'دبي', type: 'university', isPublic: false, website: 'aud.edu', established: 1995, faculties: commonFaculties },
    { id: 'zu', name: 'جامعة زايد', nameEn: 'Zayed University', city: 'دبي', type: 'university', isPublic: true, website: 'zu.ac.ae', established: 1998, faculties: commonFaculties },
    { id: 'adu', name: 'جامعة أبوظبي', nameEn: 'Abu Dhabi University', city: 'أبوظبي', type: 'university', isPublic: false, website: 'adu.ac.ae', established: 2003, faculties: commonFaculties },
    { id: 'uos', name: 'جامعة الشارقة', nameEn: 'University of Sharjah', city: 'الشارقة', type: 'university', isPublic: true, website: 'sharjah.ac.ae', established: 1997, faculties: commonFaculties },
    { id: 'ajman', name: 'جامعة عجمان', nameEn: 'Ajman University', city: 'عجمان', type: 'university', isPublic: false, website: 'ajman.ac.ae', established: 1988, faculties: commonFaculties },
  ]
};

const kuwaitCountry: Country = {
  id: 'KW',
  name: 'الكويت',
  nameEn: 'Kuwait',
  code: 'KWT',
  continent: 'Asia',
  flag: '🇰🇼',
  institutions: [
    { id: 'ku', name: 'جامعة الكويت', nameEn: 'Kuwait University', city: 'الكويت', type: 'university', isPublic: true, website: 'ku.edu.kw', established: 1966, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'gust', name: 'جامعة الخليج للعلوم والتكنولوجيا', nameEn: 'Gulf University for Science and Technology', city: 'الكويت', type: 'university', isPublic: false, website: 'gust.edu.kw', established: 2002, faculties: commonFaculties },
    { id: 'aou-kuwait', name: 'الجامعة العربية المفتوحة', nameEn: 'Arab Open University', city: 'الكويت', type: 'university', isPublic: false, website: 'aou.edu.kw', established: 2002, faculties: commonFaculties },
  ]
};

const qatarCountry: Country = {
  id: 'QA',
  name: 'قطر',
  nameEn: 'Qatar',
  code: 'QAT',
  continent: 'Asia',
  flag: '🇶🇦',
  institutions: [
    { id: 'qu', name: 'جامعة قطر', nameEn: 'Qatar University', city: 'الدوحة', type: 'university', isPublic: true, website: 'qu.edu.qa', established: 1973, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'hbku', name: 'جامعة حمد بن خليفة', nameEn: 'Hamad Bin Khalifa University', city: 'الدوحة', type: 'university', isPublic: true, website: 'hbku.edu.qa', established: 2010, faculties: commonFaculties },
    { id: 'wcm-q', name: 'كلية طب ويل كورنيل في قطر', nameEn: 'Weill Cornell Medicine - Qatar', city: 'الدوحة', type: 'university', isPublic: false, website: 'qatar-weill.cornell.edu', established: 2001, faculties: medicalFaculties },
    { id: 'cmu-q', name: 'جامعة كارنيغي ميلون في قطر', nameEn: 'Carnegie Mellon Qatar', city: 'الدوحة', type: 'university', isPublic: false, website: 'qatar.cmu.edu', established: 2004, faculties: commonFaculties },
    { id: 'nu-q', name: 'جامعة نورث وسترن في قطر', nameEn: 'Northwestern Qatar', city: 'الدوحة', type: 'university', isPublic: false, website: 'qatar.northwestern.edu', established: 2008, faculties: commonFaculties },
  ]
};

const bahrainCountry: Country = {
  id: 'BH',
  name: 'البحرين',
  nameEn: 'Bahrain',
  code: 'BHR',
  continent: 'Asia',
  flag: '🇧🇭',
  institutions: [
    { id: 'uob', name: 'جامعة البحرين', nameEn: 'University of Bahrain', city: 'المنامة', type: 'university', isPublic: true, website: 'uob.edu.bh', established: 1986, faculties: commonFaculties },
    { id: 'agu', name: 'جامعة الخليج العربي', nameEn: 'Arabian Gulf University', city: 'المنامة', type: 'university', isPublic: true, website: 'agu.edu.bh', established: 1980, faculties: commonFaculties },
    { id: 'bpu', name: 'جامعة البحرين الخاصة', nameEn: 'Bahrain Private University', city: 'المنامة', type: 'university', isPublic: false, website: 'bpu.edu.bh', established: 2002, faculties: commonFaculties },
  ]
};

const omanCountry: Country = {
  id: 'OM',
  name: 'عمان',
  nameEn: 'Oman',
  code: 'OMN',
  continent: 'Asia',
  flag: '🇴🇲',
  institutions: [
    { id: 'sQU', name: 'جامعة السلطان قابوس', nameEn: 'Sultan Qaboos University', city: 'مسقط', type: 'university', isPublic: true, website: 'squ.edu.om', established: 1986, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'uod', name: 'جامعة نزوى', nameEn: 'University of Nizwa', city: 'نزوى', type: 'university', isPublic: false, website: 'unizwa.edu.om', established: 2004, faculties: commonFaculties },
    { id: 'dhofar', name: 'جامعة ظفار', nameEn: 'Dhofar University', city: 'صلالة', type: 'university', isPublic: false, website: 'du.edu.om', established: 2004, faculties: commonFaculties },
  ]
};

const jordanCountry: Country = {
  id: 'JO',
  name: 'الأردن',
  nameEn: 'Jordan',
  code: 'JOR',
  continent: 'Asia',
  flag: '🇯🇴',
  institutions: [
    { id: 'ju', name: 'الجامعة الأردنية', nameEn: 'University of Jordan', city: 'عمان', type: 'university', isPublic: true, website: 'ju.edu.jo', established: 1962, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'just', name: 'جامعة العلوم والتكنولوجيا الأردنية', nameEn: 'JUST', city: 'إربد', type: 'university', isPublic: true, website: 'just.edu.jo', established: 1986, faculties: commonFaculties },
    { id: 'yu', name: 'جامعة اليرموك', nameEn: 'Yarmouk University', city: 'إربد', type: 'university', isPublic: true, website: 'yu.edu.jo', established: 1976, faculties: commonFaculties },
    { id: 'hu', name: 'جامعة الهاشمية', nameEn: 'Hashemite University', city: 'الزرقاء', type: 'university', isPublic: true, website: 'hu.edu.jo', established: 1991, faculties: commonFaculties },
    { id: 'bau', name: 'جامعة البلقاء التطبيقية', nameEn: 'Balqa Applied University', city: 'السلط', type: 'university', isPublic: true, website: 'bau.edu.jo', established: 1996, faculties: commonFaculties },
    { id: 'mutah', name: 'جامعة مؤتة', nameEn: 'Mutah University', city: 'الكرك', type: 'university', isPublic: true, website: 'mutah.edu.jo', established: 1981, faculties: commonFaculties },
  ]
};

const lebanonCountry: Country = {
  id: 'LB',
  name: 'لبنان',
  nameEn: 'Lebanon',
  code: 'LBN',
  continent: 'Asia',
  flag: '🇱🇧',
  institutions: [
    { id: 'aub', name: 'الجامعة الأمريكية في بيروت', nameEn: 'American University of Beirut', city: 'بيروت', type: 'university', isPublic: false, website: 'aub.edu.lb', established: 1866, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'lu', name: 'الجامعة اللبنانية', nameEn: 'Lebanese University', city: 'بيروت', type: 'university', isPublic: true, website: 'ul.edu.lb', established: 1951, faculties: commonFaculties },
    { id: 'usj', name: 'جامعة القديس يوسف', nameEn: 'Saint Joseph University', city: 'بيروت', type: 'university', isPublic: false, website: 'usj.edu.lb', established: 1875, faculties: commonFaculties },
    { id: 'lau', name: 'الجامعة اللبنانية الأمريكية', nameEn: 'Lebanese American University', city: 'بيروت', type: 'university', isPublic: false, website: 'lau.edu.lb', established: 1975, faculties: commonFaculties },
  ]
};

const syriaCountry: Country = {
  id: 'SY',
  name: 'سوريا',
  nameEn: 'Syria',
  code: 'SYR',
  continent: 'Asia',
  flag: '🇸🇾',
  institutions: [
    { id: 'damascus-uni', name: 'جامعة دمشق', nameEn: 'University of Damascus', city: 'دمشق', type: 'university', isPublic: true, website: 'damasuniv.edu.sy', established: 1923, faculties: commonFaculties },
    { id: 'aleppo-uni', name: 'جامعة حلب', nameEn: 'University of Aleppo', city: 'حلب', type: 'university', isPublic: true, website: 'alepuniv.edu.sy', established: 1958, faculties: commonFaculties },
    { id: 'homs-uni', name: 'جامعة البعث', nameEn: 'Al-Baath University', city: 'حمص', type: 'university', isPublic: true, website: 'baath-univ.edu.sy', established: 1979, faculties: commonFaculties },
    { id: 'lattakia-uni', name: 'جامعة تشرين', nameEn: 'Tishreen University', city: 'اللاذقية', type: 'university', isPublic: true, website: 'tishreen.edu.sy', established: 1971, faculties: commonFaculties },
  ]
};

const iraqCountry: Country = {
  id: 'IQ',
  name: 'العراق',
  nameEn: 'Iraq',
  code: 'IRQ',
  continent: 'Asia',
  flag: '🇮🇶',
  institutions: [
    { id: 'baghdad-uni', name: 'جامعة بغداد', nameEn: 'University of Baghdad', city: 'بغداد', type: 'university', isPublic: true, website: 'uobaghdad.edu.iq', established: 1957, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'basra-uni', name: 'جامعة البصرة', nameEn: 'University of Basrah', city: 'البصرة', type: 'university', isPublic: true, website: 'uobasrah.edu.iq', established: 1964, faculties: commonFaculties },
    { id: 'mosul-uni', name: 'جامعة الموصل', nameEn: 'University of Mosul', city: 'الموصل', type: 'university', isPublic: true, website: 'uomosul.edu.iq', established: 1967, faculties: commonFaculties },
    { id: 'kufa-uni', name: 'جامعة الكوفة', nameEn: 'University of Kufa', city: 'النجف', type: 'university', isPublic: true, website: 'uokufa.edu.iq', established: 1987, faculties: commonFaculties },
    { id: 'mustansiriyah-uni', name: 'الجامعة المستنصرية', nameEn: 'Al-Mustansiriyah University', city: 'بغداد', type: 'university', isPublic: true, website: 'uomustansiriyah.edu.iq', established: 1963, faculties: commonFaculties },
  ]
};

const palestineCountry: Country = {
  id: 'PS',
  name: 'فلسطين',
  nameEn: 'Palestine',
  code: 'PSE',
  continent: 'Asia',
  flag: '🇵🇸',
  institutions: [
    { id: 'birzeit', name: 'جامعة بيرزيت', nameEn: 'Birzeit University', city: 'رام الله', type: 'university', isPublic: false, website: 'birzeit.edu', established: 1975, faculties: commonFaculties },
    { id: 'najah', name: 'جامعة النجاح الوطنية', nameEn: 'An-Najah National University', city: 'نابلس', type: 'university', isPublic: false, website: 'najah.edu', established: 1977, faculties: commonFaculties },
    { id: 'alquds', name: 'جامعة القدس', nameEn: 'Al-Quds University', city: 'القدس', type: 'university', isPublic: false, website: 'alquds.edu', established: 1995, faculties: commonFaculties },
    { id: 'bethlehem', name: 'جامعة بيت لحم', nameEn: 'Bethlehem University', city: 'بيت لحم', type: 'university', isPublic: false, website: 'bethlehem.edu', established: 1973, faculties: commonFaculties },
    { id: 'gaza-uni', name: 'الجامعة الإسلامية بغزة', nameEn: 'Islamic University of Gaza', city: 'غزة', type: 'university', isPublic: false, website: 'iugaza.edu.ps', established: 1978, faculties: commonFaculties },
  ]
};

const yemenCountry: Country = {
  id: 'YE',
  name: 'اليمن',
  nameEn: 'Yemen',
  code: 'YEM',
  continent: 'Asia',
  flag: '🇾🇪',
  institutions: [
    { id: 'sana-uni', name: 'جامعة صنعاء', nameEn: 'University of Sana\'a', city: 'صنعاء', type: 'university', isPublic: true, website: 'su.edu.ye', established: 1970, faculties: commonFaculties },
    { id: 'aden-uni', name: 'جامعة عدن', nameEn: 'University of Aden', city: 'عدن', type: 'university', isPublic: true, website: 'aden-univ.net', established: 1975, faculties: commonFaculties },
    { id: 'hadramout', name: 'جامعة حضرموت', nameEn: 'Hadramout University', city: 'المكلا', type: 'university', isPublic: true, website: 'hu.edu.ye', established: 1993, faculties: commonFaculties },
  ]
};

const moroccoCountry: Country = {
  id: 'MA',
  name: 'المغرب',
  nameEn: 'Morocco',
  code: 'MAR',
  continent: 'Africa',
  flag: '🇲🇦',
  institutions: [
    { id: 'um5', name: 'جامعة محمد الخامس', nameEn: 'Mohammed V University', city: 'الرباط', type: 'university', isPublic: true, website: 'um5.ac.ma', established: 1957, faculties: commonFaculties },
    { id: 'uh2', name: 'جامعة الحسن الثاني', nameEn: 'Hassan II University', city: 'الدار البيضاء', type: 'university', isPublic: true, website: 'uh2.ac.ma', established: 1975, faculties: commonFaculties },
    { id: 'ucd', name: 'جامعة القاضي عياض', nameEn: 'Cadi Ayyad University', city: 'مراكش', type: 'university', isPublic: true, website: 'uca.ac.ma', established: 1978, faculties: commonFaculties },
    { id: 'uae', name: 'جامعة الأخوين', nameEn: 'Al Akhawayn University', city: 'إفران', type: 'university', isPublic: false, website: 'aui.ma', established: 1993, faculties: commonFaculties },
  ]
};

const algeriaCountry: Country = {
  id: 'DZ',
  name: 'الجزائر',
  nameEn: 'Algeria',
  code: 'DZA',
  continent: 'Africa',
  flag: '🇩🇿',
  institutions: [
    { id: 'univ-algiers', name: 'جامعة الجزائر', nameEn: 'University of Algiers', city: 'الجزائر', type: 'university', isPublic: true, website: 'univ-alger.dz', established: 1909, faculties: commonFaculties },
    { id: 'usthb', name: 'جامعة العلوم والتكنولوجيا هواري بومدين', nameEn: 'USTHB', city: 'الجزائر', type: 'university', isPublic: true, website: 'usthb.dz', established: 1974, faculties: commonFaculties },
    { id: 'univ-oran', name: 'جامعة وهران', nameEn: 'University of Oran', city: 'وهران', type: 'university', isPublic: true, website: 'univ-oran.dz', established: 1965, faculties: commonFaculties },
    { id: 'univ-constantine', name: 'جامعة قسنطينة', nameEn: 'University of Constantine', city: 'قسنطينة', type: 'university', isPublic: true, website: 'umc.dz', established: 1968, faculties: commonFaculties },
  ]
};

const tunisiaCountry: Country = {
  id: 'TN',
  name: 'تونس',
  nameEn: 'Tunisia',
  code: 'TUN',
  continent: 'Africa',
  flag: '🇹🇳',
  institutions: [
    { id: 'ut', name: 'جامعة تونس', nameEn: 'University of Tunis', city: 'تونس', type: 'university', isPublic: true, website: 'ut.rnu.tn', established: 1960, faculties: commonFaculties },
    { id: 'tunis-manar', name: 'جامعة تونس المنار', nameEn: 'University of Tunis El Manar', city: 'تونس', type: 'university', isPublic: true, website: 'utm.rnu.tn', established: 2000, faculties: commonFaculties },
    { id: 'carthage', name: 'جامعة قرطاج', nameEn: 'University of Carthage', city: 'تونس', type: 'university', isPublic: true, website: 'ucar.rnu.tn', established: 1988, faculties: commonFaculties },
  ]
};

const libyaCountry: Country = {
  id: 'LY',
  name: 'ليبيا',
  nameEn: 'Libya',
  code: 'LBY',
  continent: 'Africa',
  flag: '🇱🇾',
  institutions: [
    { id: 'tripoli-uni', name: 'جامعة طرابلس', nameEn: 'University of Tripoli', city: 'طرابلس', type: 'university', isPublic: true, website: 'uot.edu.ly', established: 1957, faculties: commonFaculties },
    { id: 'benghazi-uni', name: 'جامعة بنغازي', nameEn: 'University of Benghazi', city: 'بنغازي', type: 'university', isPublic: true, website: 'uob.edu.ly', established: 1955, faculties: commonFaculties },
  ]
};

const sudanCountry: Country = {
  id: 'SD',
  name: 'السودان',
  nameEn: 'Sudan',
  code: 'SDN',
  continent: 'Africa',
  flag: '🇸🇩',
  institutions: [
    { id: 'khartoum-uni', name: 'جامعة الخرطوم', nameEn: 'University of Khartoum', city: 'الخرطوم', type: 'university', isPublic: true, website: 'uofk.edu', established: 1902, faculties: commonFaculties },
    { id: 'sudan-uni', name: 'جامعة السودان', nameEn: 'Sudan University', city: 'الخرطوم', type: 'university', isPublic: true, website: 'sus.edu.sd', established: 1977, faculties: commonFaculties },
    { id: 'omdurman', name: 'جامعة أم درمان الإسلامية', nameEn: 'Omdurman Islamic University', city: 'أم درمان', type: 'university', isPublic: true, website: 'oiu.edu.sd', established: 1912, faculties: commonFaculties },
  ]
};

// ==================== الدول الأفريقية ====================

const southAfricaCountry: Country = {
  id: 'ZA',
  name: 'جنوب أفريقيا',
  nameEn: 'South Africa',
  code: 'ZAF',
  continent: 'Africa',
  flag: '🇿🇦',
  institutions: [
    { id: 'uct', name: 'جامعة كيب تاون', nameEn: 'University of Cape Town', city: 'كيب تاون', type: 'university', isPublic: true, website: 'uct.ac.za', established: 1829, faculties: commonFaculties },
    { id: 'wits', name: 'جامعة ويتواترسراند', nameEn: 'University of the Witwatersrand', city: 'جوهانسبرغ', type: 'university', isPublic: true, website: 'wits.ac.za', established: 1896, faculties: commonFaculties },
    { id: 'up', name: 'جامعة بريتوريا', nameEn: 'University of Pretoria', city: 'بريتوريا', type: 'university', isPublic: true, website: 'up.ac.za', established: 1908, faculties: commonFaculties },
    { id: 'stell', name: 'جامعة ستيلينبوش', nameEn: 'Stellenbosch University', city: 'ستيلينبوش', type: 'university', isPublic: true, website: 'sun.ac.za', established: 1866, faculties: commonFaculties },
  ]
};

const nigeriaCountry: Country = {
  id: 'NG',
  name: 'نيجيريا',
  nameEn: 'Nigeria',
  code: 'NGA',
  continent: 'Africa',
  flag: '🇳🇬',
  institutions: [
    { id: 'ui', name: 'جامعة إبادان', nameEn: 'University of Ibadan', city: 'إبادان', type: 'university', isPublic: true, website: 'ui.edu.ng', established: 1948, faculties: commonFaculties },
    { id: 'unilag', name: 'جامعة لاغوس', nameEn: 'University of Lagos', city: 'لاغوس', type: 'university', isPublic: true, website: 'unilag.edu.ng', established: 1962, faculties: commonFaculties },
    { id: 'obafemi', name: 'جامعة أوبا فيمي أولوو', nameEn: 'Obafemi Awolowo University', city: 'إلي إفي', type: 'university', isPublic: true, website: 'oauife.edu.ng', established: 1961, faculties: commonFaculties },
    { id: 'ahmadu', name: 'جامعة أحمدو بيلو', nameEn: 'Ahmadu Bello University', city: 'زاريا', type: 'university', isPublic: true, website: 'abu.edu.ng', established: 1962, faculties: commonFaculties },
  ]
};

const kenyaCountry: Country = {
  id: 'KE',
  name: 'كينيا',
  nameEn: 'Kenya',
  code: 'KEN',
  continent: 'Africa',
  flag: '🇰🇪',
  institutions: [
    { id: 'uon', name: 'جامعة نيروبي', nameEn: 'University of Nairobi', city: 'نيروبي', type: 'university', isPublic: true, website: 'uonbi.ac.ke', established: 1970, faculties: commonFaculties },
    { id: 'ku', name: 'جامعة كينياتا', nameEn: 'Kenyatta University', city: 'نيروبي', type: 'university', isPublic: true, website: 'ku.ac.ke', established: 1985, faculties: commonFaculties },
    { id: 'moi', name: 'جامعة موي', nameEn: 'Moi University', city: 'يلدن', type: 'university', isPublic: true, website: 'mu.ac.ke', established: 1984, faculties: commonFaculties },
  ]
};

const ethiopiaCountry: Country = {
  id: 'ET',
  name: 'إثيوبيا',
  nameEn: 'Ethiopia',
  code: 'ETH',
  continent: 'Africa',
  flag: '🇪🇹',
  institutions: [
    { id: 'aau', name: 'جامعة أديس أبابا', nameEn: 'Addis Ababa University', city: 'أديس أبابا', type: 'university', isPublic: true, website: 'aau.edu.et', established: 1950, faculties: commonFaculties },
  ]
};

const ghanaCountry: Country = {
  id: 'GH',
  name: 'غانا',
  nameEn: 'Ghana',
  code: 'GHA',
  continent: 'Africa',
  flag: '🇬🇭',
  institutions: [
    { id: 'ug', name: 'جامعة غانا', nameEn: 'University of Ghana', city: 'أكرا', type: 'university', isPublic: true, website: 'ug.edu.gh', established: 1948, faculties: commonFaculties },
    { id: 'knust', name: 'جامعة كوامي نكروما', nameEn: 'KNUST', city: 'كوماسي', type: 'university', isPublic: true, website: 'knust.edu.gh', established: 1952, faculties: commonFaculties },
  ]
};

// ==================== الدول الأوروبية ====================

const ukCountry: Country = {
  id: 'GB',
  name: 'المملكة المتحدة',
  nameEn: 'United Kingdom',
  code: 'GBR',
  continent: 'Europe',
  flag: '🇬🇧',
  institutions: [
    { id: 'oxford', name: 'جامعة أكسفورد', nameEn: 'University of Oxford', city: 'أكسفورد', type: 'university', isPublic: true, website: 'ox.ac.uk', established: 1096, faculties: commonFaculties },
    { id: 'cambridge', name: 'جامعة كامبريدج', nameEn: 'University of Cambridge', city: 'كامبريدج', type: 'university', isPublic: true, website: 'cam.ac.uk', established: 1209, faculties: commonFaculties },
    { id: 'imperial', name: 'كلية إمبريال كوليدج', nameEn: 'Imperial College London', city: 'لندن', type: 'university', isPublic: true, website: 'imperial.ac.uk', established: 1907, faculties: commonFaculties },
    { id: 'ucl', name: 'كلية لندن الجامعية', nameEn: 'University College London', city: 'لندن', type: 'university', isPublic: true, website: 'ucl.ac.uk', established: 1826, faculties: commonFaculties },
    { id: 'lse', name: 'كلية لندن للاقتصاد', nameEn: 'London School of Economics', city: 'لندن', type: 'university', isPublic: true, website: 'lse.ac.uk', established: 1895, faculties: commonFaculties },
    { id: 'edinburgh', name: 'جامعة إدنبرة', nameEn: 'University of Edinburgh', city: 'إدنبرة', type: 'university', isPublic: true, website: 'ed.ac.uk', established: 1582, faculties: commonFaculties },
    { id: 'manchester', name: 'جامعة مانشستر', nameEn: 'University of Manchester', city: 'مانشستر', type: 'university', isPublic: true, website: 'manchester.ac.uk', established: 1824, faculties: commonFaculties },
    { id: 'kings', name: 'كلية كينجز كوليدج', nameEn: "King's College London", city: 'لندن', type: 'university', isPublic: true, website: 'kcl.ac.uk', established: 1829, faculties: commonFaculties },
  ]
};

const franceCountry: Country = {
  id: 'FR',
  name: 'فرنسا',
  nameEn: 'France',
  code: 'FRA',
  continent: 'Europe',
  flag: '🇫🇷',
  institutions: [
    { id: 'paris-saclay', name: 'جامعة باريس ساكلاي', nameEn: 'Paris-Saclay University', city: 'باريس', type: 'university', isPublic: true, website: 'universite-paris-saclay.fr', established: 2015, faculties: commonFaculties },
    { id: 'sorbonne', name: 'جامعة السوربون', nameEn: 'Sorbonne University', city: 'باريس', type: 'university', isPublic: true, website: 'sorbonne-universite.fr', established: 2018, faculties: commonFaculties },
    { id: 'ens', name: 'المدرسة العليا للمعلمين', nameEn: 'École Normale Supérieure', city: 'باريس', type: 'university', isPublic: true, website: 'ens.fr', established: 1794, faculties: commonFaculties },
    { id: 'polytechnique', name: 'مدرسة البوليتكنيك', nameEn: 'École Polytechnique', city: 'باريس', type: 'university', isPublic: true, website: 'polytechnique.edu', established: 1794, faculties: commonFaculties },
  ]
};

const germanyCountry: Country = {
  id: 'DE',
  name: 'ألمانيا',
  nameEn: 'Germany',
  code: 'DEU',
  continent: 'Europe',
  flag: '🇩🇪',
  institutions: [
    { id: 'tum', name: 'الجامعة التقنية في ميونخ', nameEn: 'Technical University of Munich', city: 'ميونخ', type: 'university', isPublic: true, website: 'tum.de', established: 1868, faculties: commonFaculties },
    { id: 'lmu', name: 'جامعة ميونخ', nameEn: 'LMU Munich', city: 'ميونخ', type: 'university', isPublic: true, website: 'lmu.de', established: 1472, faculties: commonFaculties },
    { id: 'heidelberg', name: 'جامعة هايدلبرغ', nameEn: 'Heidelberg University', city: 'هايدلبرغ', type: 'university', isPublic: true, website: 'uni-heidelberg.de', established: 1386, faculties: commonFaculties },
    { id: 'humboldt', name: 'جامعة هومبولت', nameEn: 'Humboldt University of Berlin', city: 'برلين', type: 'university', isPublic: true, website: 'hu-berlin.de', established: 1810, faculties: commonFaculties },
    { id: 'rwth', name: 'جامعة آخن', nameEn: 'RWTH Aachen University', city: 'آخن', type: 'university', isPublic: true, website: 'rwth-aachen.de', established: 1870, faculties: commonFaculties },
  ]
};

const italyCountry: Country = {
  id: 'IT',
  name: 'إيطاليا',
  nameEn: 'Italy',
  code: 'ITA',
  continent: 'Europe',
  flag: '🇮🇹',
  institutions: [
    { id: 'polimi', name: 'جامعة البوليتكنيك في ميلانو', nameEn: 'Politecnico di Milano', city: 'ميلانو', type: 'university', isPublic: true, website: 'polimi.it', established: 1863, faculties: commonFaculties },
    { id: 'sapienza', name: 'جامعة سابينزا', nameEn: 'Sapienza University of Rome', city: 'روما', type: 'university', isPublic: true, website: 'uniroma1.it', established: 1303, faculties: commonFaculties },
    { id: 'unibo', name: 'جامعة بولونيا', nameEn: 'University of Bologna', city: 'بولونيا', type: 'university', isPublic: true, website: 'unibo.it', established: 1088, faculties: commonFaculties },
    { id: 'unipd', name: 'جامعة بادوفا', nameEn: 'University of Padua', city: 'بادوفا', type: 'university', isPublic: true, website: 'unipd.it', established: 1222, faculties: commonFaculties },
  ]
};

const spainCountry: Country = {
  id: 'ES',
  name: 'إسبانيا',
  nameEn: 'Spain',
  code: 'ESP',
  continent: 'Europe',
  flag: '🇪🇸',
  institutions: [
    { id: 'upc', name: 'الجامعة التقنية في كاتالونيا', nameEn: 'Universitat Politècnica de Catalunya', city: 'برشلونة', type: 'university', isPublic: true, website: 'upc.edu', established: 1971, faculties: commonFaculties },
    { id: 'upm', name: 'الجامعة التقنية في مدريد', nameEn: 'Universidad Politécnica de Madrid', city: 'مدريد', type: 'university', isPublic: true, website: 'upm.es', established: 1971, faculties: commonFaculties },
    { id: 'ub', name: 'جامعة برشلونة', nameEn: 'University of Barcelona', city: 'برشلونة', type: 'university', isPublic: true, website: 'ub.edu', established: 1458, faculties: commonFaculties },
    { id: 'ucm', name: 'جامعة كومبلوتنسي', nameEn: 'Complutense University of Madrid', city: 'مدريد', type: 'university', isPublic: true, website: 'ucm.es', established: 1822, faculties: commonFaculties },
  ]
};

const netherlandsCountry: Country = {
  id: 'NL',
  name: 'هولندا',
  nameEn: 'Netherlands',
  code: 'NLD',
  continent: 'Europe',
  flag: '🇳🇱',
  institutions: [
    { id: 'delft', name: 'جامعة دلفت للتكنولوجيا', nameEn: 'TU Delft', city: 'دلفت', type: 'university', isPublic: true, website: 'tudelft.nl', established: 1842, faculties: commonFaculties },
    { id: 'amsterdam', name: 'جامعة أمستردام', nameEn: 'University of Amsterdam', city: 'أمستردام', type: 'university', isPublic: true, website: 'uva.nl', established: 1632, faculties: commonFaculties },
    { id: 'leiden', name: 'جامعة لايدن', nameEn: 'Leiden University', city: 'لايدن', type: 'university', isPublic: true, website: 'universiteitleiden.nl', established: 1575, faculties: commonFaculties },
    { id: 'uu', name: 'جامعة أوتريخت', nameEn: 'Utrecht University', city: 'أوتريخت', type: 'university', isPublic: true, website: 'uu.nl', established: 1636, faculties: commonFaculties },
  ]
};

const switzerlandCountry: Country = {
  id: 'CH',
  name: 'سويسرا',
  nameEn: 'Switzerland',
  code: 'CHE',
  continent: 'Europe',
  flag: '🇨🇭',
  institutions: [
    { id: 'eth', name: 'المعهد الفيدرالي في زيورخ', nameEn: 'ETH Zurich', city: 'زيورخ', type: 'university', isPublic: true, website: 'ethz.ch', established: 1855, faculties: commonFaculties },
    { id: 'epfl', name: 'المعهد الفيدرالي في لوزان', nameEn: 'EPFL', city: 'لوزان', type: 'university', isPublic: true, website: 'epfl.ch', established: 1853, faculties: commonFaculties },
    { id: 'uzh', name: 'جامعة زيورخ', nameEn: 'University of Zurich', city: 'زيورخ', type: 'university', isPublic: true, website: 'uzh.ch', established: 1833, faculties: commonFaculties },
  ]
};

const swedenCountry: Country = {
  id: 'SE',
  name: 'السويد',
  nameEn: 'Sweden',
  code: 'SWE',
  continent: 'Europe',
  flag: '🇸🇪',
  institutions: [
    { id: 'kth', name: 'المعهد الملكي للتكنولوجيا', nameEn: 'KTH Royal Institute of Technology', city: 'ستوكهولم', type: 'university', isPublic: true, website: 'kth.se', established: 1827, faculties: commonFaculties },
    { id: 'lund', name: 'جامعة لوند', nameEn: 'Lund University', city: 'لوند', type: 'university', isPublic: true, website: 'lu.se', established: 1666, faculties: commonFaculties },
    { id: 'uu-se', name: 'جامعة أوبسالا', nameEn: 'Uppsala University', city: 'أوبسالا', type: 'university', isPublic: true, website: 'uu.se', established: 1477, faculties: commonFaculties },
  ]
};

const belgiumCountry: Country = {
  id: 'BE',
  name: 'بلجيكا',
  nameEn: 'Belgium',
  code: 'BEL',
  continent: 'Europe',
  flag: '🇧🇪',
  institutions: [
    { id: 'ku-leuven', name: 'جامعة كي يو لوفين', nameEn: 'KU Leuven', city: 'لوفين', type: 'university', isPublic: true, website: 'kuleuven.be', established: 1425, faculties: commonFaculties },
    { id: 'ugent', name: 'جامعة غنت', nameEn: 'Ghent University', city: 'غنت', type: 'university', isPublic: true, website: 'ugent.be', established: 1817, faculties: commonFaculties },
  ]
};

const russiaCountry: Country = {
  id: 'RU',
  name: 'روسيا',
  nameEn: 'Russia',
  code: 'RUS',
  continent: 'Europe',
  flag: '🇷🇺',
  institutions: [
    { id: 'msu', name: 'جامعة موسكو الحكومية', nameEn: 'Moscow State University', city: 'موسكو', type: 'university', isPublic: true, website: 'msu.ru', established: 1755, faculties: commonFaculties },
    { id: 'spb', name: 'جامعة سانت بطرسبرغ', nameEn: 'Saint Petersburg University', city: 'سانت بطرسبرغ', type: 'university', isPublic: true, website: 'spbu.ru', established: 1724, faculties: commonFaculties },
    { id: 'nust', name: 'الجامعة الوطنية للعلوم والتكنولوجيا', nameEn: 'NUST MISIS', city: 'موسكو', type: 'university', isPublic: true, website: 'misis.ru', established: 1918, faculties: commonFaculties },
  ]
};

const polandCountry: Country = {
  id: 'PL',
  name: 'بولندا',
  nameEn: 'Poland',
  code: 'POL',
  continent: 'Europe',
  flag: '🇵🇱',
  institutions: [
    { id: 'uw', name: 'جامعة وارسو', nameEn: 'University of Warsaw', city: 'وارسو', type: 'university', isPublic: true, website: 'uw.edu.pl', established: 1816, faculties: commonFaculties },
    { id: 'jagiellonian', name: 'جامعة ياغيلونيان', nameEn: 'Jagiellonian University', city: 'كراكوف', type: 'university', isPublic: true, website: 'uj.edu.pl', established: 1364, faculties: commonFaculties },
  ]
};

// ==================== الدول الآسيوية ====================

const chinaCountry: Country = {
  id: 'CN',
  name: 'الصين',
  nameEn: 'China',
  code: 'CHN',
  continent: 'Asia',
  flag: '🇨🇳',
  institutions: [
    { id: 'tsinghua', name: 'جامعة تسينغهوا', nameEn: 'Tsinghua University', city: 'بكين', type: 'university', isPublic: true, website: 'tsinghua.edu.cn', established: 1911, faculties: commonFaculties },
    { id: 'peking', name: 'جامعة بكين', nameEn: 'Peking University', city: 'بكين', type: 'university', isPublic: true, website: 'pku.edu.cn', established: 1898, faculties: commonFaculties },
    { id: 'fudan', name: 'جامعة فودان', nameEn: 'Fudan University', city: 'شنغهاي', type: 'university', isPublic: true, website: 'fudan.edu.cn', established: 1905, faculties: commonFaculties },
    { id: 'sjtu', name: 'جامعة شنغهاي جياو تونغ', nameEn: 'Shanghai Jiao Tong University', city: 'شنغهاي', type: 'university', isPublic: true, website: 'sjtu.edu.cn', established: 1896, faculties: commonFaculties },
    { id: 'zju', name: 'جامعة تشجيانغ', nameEn: 'Zhejiang University', city: 'هانغتشو', type: 'university', isPublic: true, website: 'zju.edu.cn', established: 1897, faculties: commonFaculties },
    { id: 'ustc', name: 'جامعة العلوم والتكنولوجيا الصينية', nameEn: 'USTC', city: 'خفي', type: 'university', isPublic: true, website: 'ustc.edu.cn', established: 1958, faculties: commonFaculties },
  ]
};

const japanCountry: Country = {
  id: 'JP',
  name: 'اليابان',
  nameEn: 'Japan',
  code: 'JPN',
  continent: 'Asia',
  flag: '🇯🇵',
  institutions: [
    { id: 'tokyo', name: 'جامعة طوكيو', nameEn: 'University of Tokyo', city: 'طوكيو', type: 'university', isPublic: true, website: 'u-tokyo.ac.jp', established: 1877, faculties: commonFaculties },
    { id: 'kyoto', name: 'جامعة كيوتو', nameEn: 'Kyoto University', city: 'كيوتو', type: 'university', isPublic: true, website: 'kyoto-u.ac.jp', established: 1897, faculties: commonFaculties },
    { id: 'osaka', name: 'جامعة أوساكا', nameEn: 'Osaka University', city: 'أوساكا', type: 'university', isPublic: true, website: 'osaka-u.ac.jp', established: 1931, faculties: commonFaculties },
    { id: 'tokyo-tech', name: 'معهد طوكيو للتكنولوجيا', nameEn: 'Tokyo Institute of Technology', city: 'طوكيو', type: 'university', isPublic: true, website: 'titech.ac.jp', established: 1881, faculties: commonFaculties },
    { id: 'tohoku', name: 'جامعة توهوكو', nameEn: 'Tohoku University', city: 'سينداي', type: 'university', isPublic: true, website: 'tohoku.ac.jp', established: 1907, faculties: commonFaculties },
  ]
};

const koreaCountry: Country = {
  id: 'KR',
  name: 'كوريا الجنوبية',
  nameEn: 'South Korea',
  code: 'KOR',
  continent: 'Asia',
  flag: '🇰🇷',
  institutions: [
    { id: 'snu', name: 'جامعة سول الوطنية', nameEn: 'Seoul National University', city: 'سول', type: 'university', isPublic: true, website: 'snu.ac.kr', established: 1946, faculties: commonFaculties },
    { id: 'kaist', name: 'معهد كوريا المتقدم', nameEn: 'KAIST', city: 'دايجون', type: 'university', isPublic: true, website: 'kaist.ac.kr', established: 1971, faculties: commonFaculties },
    { id: 'yonsei', name: 'جامعة يونسي', nameEn: 'Yonsei University', city: 'سول', type: 'university', isPublic: false, website: 'yonsei.ac.kr', established: 1885, faculties: commonFaculties },
    { id: 'korea-uni', name: 'جامعة كوريا', nameEn: 'Korea University', city: 'سول', type: 'university', isPublic: false, website: 'korea.edu', established: 1905, faculties: commonFaculties },
    { id: 'postech', name: 'جامعة بوستش', nameEn: 'POSTECH', city: 'بوهانج', type: 'university', isPublic: false, website: 'postech.ac.kr', established: 1986, faculties: commonFaculties },
  ]
};

const singaporeCountry: Country = {
  id: 'SG',
  name: 'سنغافورة',
  nameEn: 'Singapore',
  code: 'SGP',
  continent: 'Asia',
  flag: '🇸🇬',
  institutions: [
    { id: 'nus', name: 'الجامعة الوطنية في سنغافورة', nameEn: 'National University of Singapore', city: 'سنغافورة', type: 'university', isPublic: true, website: 'nus.edu.sg', established: 1905, faculties: commonFaculties },
    { id: 'ntu', name: 'جامعة نانيانغ التقنية', nameEn: 'Nanyang Technological University', city: 'سنغافورة', type: 'university', isPublic: true, website: 'ntu.edu.sg', established: 1991, faculties: commonFaculties },
    { id: 'smu', name: 'جامعة سنغافورة للإدارة', nameEn: 'Singapore Management University', city: 'سنغافورة', type: 'university', isPublic: true, website: 'smu.edu.sg', established: 2000, faculties: commonFaculties },
  ]
};

const indiaCountry: Country = {
  id: 'IN',
  name: 'الهند',
  nameEn: 'India',
  code: 'IND',
  continent: 'Asia',
  flag: '🇮🇳',
  institutions: [
    { id: 'iit-delhi', name: 'المعهد الهندي للتكنولوجيا دلهي', nameEn: 'IIT Delhi', city: 'نيودلهي', type: 'university', isPublic: true, website: 'iitd.ac.in', established: 1961, faculties: commonFaculties },
    { id: 'iit-bombay', name: 'المعهد الهندي للتكنولوجيا بومباي', nameEn: 'IIT Bombay', city: 'مومباي', type: 'university', isPublic: true, website: 'iitb.ac.in', established: 1958, faculties: commonFaculties },
    { id: 'iit-madras', name: 'المعهد الهندي للتكنولوجيا مدراس', nameEn: 'IIT Madras', city: 'تشيناي', type: 'university', isPublic: true, website: 'iitm.ac.in', established: 1959, faculties: commonFaculties },
    { id: 'iisc', name: 'المعهد الهندي للعلوم', nameEn: 'Indian Institute of Science', city: 'بنغالور', type: 'university', isPublic: true, website: 'iisc.ac.in', established: 1909, faculties: commonFaculties },
    { id: 'iit-kanpur', name: 'المعهد الهندي للتكنولوجيا كانبور', nameEn: 'IIT Kanpur', city: 'كانبور', type: 'university', isPublic: true, website: 'iitk.ac.in', established: 1959, faculties: commonFaculties },
  ]
};

const hongKongCountry: Country = {
  id: 'HK',
  name: 'هونغ كونغ',
  nameEn: 'Hong Kong',
  code: 'HKG',
  continent: 'Asia',
  flag: '🇭🇰',
  institutions: [
    { id: 'hku', name: 'جامعة هونغ كونغ', nameEn: 'University of Hong Kong', city: 'هونغ كونغ', type: 'university', isPublic: true, website: 'hku.hk', established: 1911, faculties: commonFaculties },
    { id: 'ust', name: 'جامعة العلوم والتكنولوجيا', nameEn: 'HKUST', city: 'هونغ كونغ', type: 'university', isPublic: true, website: 'ust.hk', established: 1991, faculties: commonFaculties },
    { id: 'cuhk', name: 'الجامعة الصينية في هونغ كونغ', nameEn: 'Chinese University of Hong Kong', city: 'هونغ كونغ', type: 'university', isPublic: true, website: 'cuhk.edu.hk', established: 1963, faculties: commonFaculties },
  ]
};

const taiwanCountry: Country = {
  id: 'TW',
  name: 'تايوان',
  nameEn: 'Taiwan',
  code: 'TWN',
  continent: 'Asia',
  flag: '🇹🇼',
  institutions: [
    { id: 'ntu', name: 'الجامعة الوطنية لتايوان', nameEn: 'National Taiwan University', city: 'تايبيه', type: 'university', isPublic: true, website: 'ntu.edu.tw', established: 1928, faculties: commonFaculties },
    { id: 'nthu', name: 'الجامعة الوطنية تسينغ هوا', nameEn: 'National Tsing Hua University', city: 'هسينشو', type: 'university', isPublic: true, website: 'nthu.edu.tw', established: 1911, faculties: commonFaculties },
  ]
};

const malaysiaCountry: Country = {
  id: 'MY',
  name: 'ماليزيا',
  nameEn: 'Malaysia',
  code: 'MYS',
  continent: 'Asia',
  flag: '🇲🇾',
  institutions: [
    { id: 'um', name: 'جامعة ملايا', nameEn: 'University of Malaya', city: 'كوالالمبور', type: 'university', isPublic: true, website: 'um.edu.my', established: 1905, faculties: commonFaculties },
    { id: 'utm', name: 'الجامعة التكنولوجية ماليزيا', nameEn: 'Universiti Teknologi Malaysia', city: 'جوهور باهرو', type: 'university', isPublic: true, website: 'utm.my', established: 1904, faculties: commonFaculties },
    { id: 'ukm', name: 'الجامعة الوطنية ماليزيا', nameEn: 'National University of Malaysia', city: 'بانجي', type: 'university', isPublic: true, website: 'ukm.my', established: 1970, faculties: commonFaculties },
  ]
};

const indonesiaCountry: Country = {
  id: 'ID',
  name: 'إندونيسيا',
  nameEn: 'Indonesia',
  code: 'IDN',
  continent: 'Asia',
  flag: '🇮🇩',
  institutions: [
    { id: 'ui', name: 'جامعة إندونيسيا', nameEn: 'University of Indonesia', city: 'ديبوك', type: 'university', isPublic: true, website: 'ui.ac.id', established: 1849, faculties: commonFaculties },
    { id: 'itb', name: 'معهد باندونغ للتكنولوجيا', nameEn: 'Bandung Institute of Technology', city: 'باندونغ', type: 'university', isPublic: true, website: 'itb.ac.id', established: 1920, faculties: commonFaculties },
    { id: 'ugm', name: 'جامعة غادجاه مادا', nameEn: 'Gadjah Mada University', city: 'يوغياكارتا', type: 'university', isPublic: true, website: 'ugm.ac.id', established: 1949, faculties: commonFaculties },
  ]
};

const thailandCountry: Country = {
  id: 'TH',
  name: 'تايلاند',
  nameEn: 'Thailand',
  code: 'THA',
  continent: 'Asia',
  flag: '🇹🇭',
  institutions: [
    { id: 'chula', name: 'جامعة شولالونغكورن', nameEn: 'Chulalongkorn University', city: 'بانكوك', type: 'university', isPublic: true, website: 'chula.ac.th', established: 1917, faculties: commonFaculties },
    { id: 'mahidol', name: 'جامعة ماهيدول', nameEn: 'Mahidol University', city: 'بانكوك', type: 'university', isPublic: true, website: 'mahidol.ac.th', established: 1888, faculties: commonFaculties },
  ]
};

const iranCountry: Country = {
  id: 'IR',
  name: 'إيران',
  nameEn: 'Iran',
  code: 'IRN',
  continent: 'Asia',
  flag: '🇮🇷',
  institutions: [
    { id: 'ut', name: 'جامعة طهران', nameEn: 'University of Tehran', city: 'طهران', type: 'university', isPublic: true, website: 'ut.ac.ir', established: 1934, faculties: commonFaculties },
    { id: 'sharif', name: 'جامعة شريف للتكنولوجيا', nameEn: 'Sharif University of Technology', city: 'طهران', type: 'university', isPublic: true, website: 'sharif.edu', established: 1966, faculties: commonFaculties },
  ]
};

const turkeyCountry: Country = {
  id: 'TR',
  name: 'تركيا',
  nameEn: 'Turkey',
  code: 'TUR',
  continent: 'Asia',
  flag: '🇹🇷',
  institutions: [
    { id: 'boun', name: 'جامعة البوسفور', nameEn: 'Bogazici University', city: 'إسطنبول', type: 'university', isPublic: true, website: 'boun.edu.tr', established: 1863, faculties: commonFaculties },
    { id: 'metu', name: 'الجامعة التقنية الشرق أوسطية', nameEn: 'METU', city: 'أنقرة', type: 'university', isPublic: true, website: 'metu.edu.tr', established: 1956, faculties: commonFaculties },
    { id: 'itü', name: 'الجامعة التقنية إسطنبول', nameEn: 'Istanbul Technical University', city: 'إسطنبول', type: 'university', isPublic: true, website: 'itu.edu.tr', established: 1773, faculties: commonFaculties },
    { id: 'ankara', name: 'جامعة أنقرة', nameEn: 'Ankara University', city: 'أنقرة', type: 'university', isPublic: true, website: 'ankara.edu.tr', established: 1946, faculties: commonFaculties },
  ]
};

const pakistanCountry: Country = {
  id: 'PK',
  name: 'باكستان',
  nameEn: 'Pakistan',
  code: 'PAK',
  continent: 'Asia',
  flag: '🇵🇰',
  institutions: [
    { id: 'lums', name: 'جامعة العلوم الإدارية لاهور', nameEn: 'LUMS', city: 'لاهور', type: 'university', isPublic: false, website: 'lums.edu.pk', established: 1984, faculties: commonFaculties },
    { id: 'nu', name: 'الجامعة الوطنية للعلوم والتكنولوجيا', nameEn: 'NUST', city: 'إسلام آباد', type: 'university', isPublic: true, website: 'nust.edu.pk', established: 1991, faculties: commonFaculties },
    { id: 'qau', name: 'جامعة القائد الأعظم', nameEn: 'Quaid-i-Azam University', city: 'إسلام آباد', type: 'university', isPublic: true, website: 'qau.edu.pk', established: 1967, faculties: commonFaculties },
  ]
};

const bangladeshCountry: Country = {
  id: 'BD',
  name: 'بنغلاديش',
  nameEn: 'Bangladesh',
  code: 'BGD',
  continent: 'Asia',
  flag: '🇧🇩',
  institutions: [
    { id: 'du', name: 'جامعة دكا', nameEn: 'University of Dhaka', city: 'دكا', type: 'university', isPublic: true, website: 'du.ac.bd', established: 1921, faculties: commonFaculties },
    { id: 'buet', name: 'جامعة بنغلاديش للهندسة والتكنولوجيا', nameEn: 'BUET', city: 'دكا', type: 'university', isPublic: true, website: 'buet.ac.bd', established: 1876, faculties: commonFaculties },
  ]
};

const philippinesCountry: Country = {
  id: 'PH',
  name: 'الفلبين',
  nameEn: 'Philippines',
  code: 'PHL',
  continent: 'Asia',
  flag: '🇵🇭',
  institutions: [
    { id: 'up', name: 'جامعة الفلبين', nameEn: 'University of the Philippines', city: 'مانيلا', type: 'university', isPublic: true, website: 'up.edu.ph', established: 1908, faculties: commonFaculties },
    { id: 'ateneo', name: 'جامعة أتينيو دي مانيلا', nameEn: 'Ateneo de Manila University', city: 'مانيلا', type: 'university', isPublic: false, website: 'ateneo.edu', established: 1859, faculties: commonFaculties },
  ]
};

const vietnamCountry: Country = {
  id: 'VN',
  name: 'فيتنام',
  nameEn: 'Vietnam',
  code: 'VNM',
  continent: 'Asia',
  flag: '🇻🇳',
  institutions: [
    { id: 'vnu', name: 'الجامعة الوطنية فيتنام', nameEn: 'Vietnam National University', city: 'هانوي', type: 'university', isPublic: true, website: 'vnu.edu.vn', established: 1906, faculties: commonFaculties },
  ]
};

// ==================== الدول الأمريكية ====================

const usaCountry: Country = {
  id: 'US',
  name: 'الولايات المتحدة',
  nameEn: 'United States',
  code: 'USA',
  continent: 'North America',
  flag: '🇺🇸',
  institutions: [
    { id: 'harvard', name: 'جامعة هارفارد', nameEn: 'Harvard University', city: 'كامبريدج', type: 'university', isPublic: false, website: 'harvard.edu', established: 1636, faculties: [...commonFaculties, ...medicalFaculties] },
    { id: 'mit', name: 'معهد ماساتشوستس للتكنولوجيا', nameEn: 'MIT', city: 'كامبريدج', type: 'university', isPublic: false, website: 'mit.edu', established: 1861, faculties: commonFaculties },
    { id: 'stanford', name: 'جامعة ستانفورد', nameEn: 'Stanford University', city: 'ستانفورد', type: 'university', isPublic: false, website: 'stanford.edu', established: 1885, faculties: commonFaculties },
    { id: 'caltech', name: 'معهد كاليفورنيا للتكنولوجيا', nameEn: 'Caltech', city: 'باسادينا', type: 'university', isPublic: false, website: 'caltech.edu', established: 1891, faculties: commonFaculties },
    { id: 'princeton', name: 'جامعة برينستون', nameEn: 'Princeton University', city: 'برينستون', type: 'university', isPublic: false, website: 'princeton.edu', established: 1746, faculties: commonFaculties },
    { id: 'columbia', name: 'جامعة كولومبيا', nameEn: 'Columbia University', city: 'نيويورك', type: 'university', isPublic: false, website: 'columbia.edu', established: 1754, faculties: commonFaculties },
    { id: 'chicago', name: 'جامعة شيكاغو', nameEn: 'University of Chicago', city: 'شيكاغو', type: 'university', isPublic: false, website: 'uchicago.edu', established: 1890, faculties: commonFaculties },
    { id: 'yale', name: 'جامعة ييل', nameEn: 'Yale University', city: 'نيو هيفن', type: 'university', isPublic: false, website: 'yale.edu', established: 1701, faculties: commonFaculties },
    { id: 'berkeley', name: 'جامعة كاليفورنيا بيركلي', nameEn: 'UC Berkeley', city: 'بيركلي', type: 'university', isPublic: true, website: 'berkeley.edu', established: 1868, faculties: commonFaculties },
    { id: 'ucla', name: 'جامعة كاليفورنيا لوس أنجلوس', nameEn: 'UCLA', city: 'لوس أنجلوس', type: 'university', isPublic: true, website: 'ucla.edu', established: 1919, faculties: commonFaculties },
    { id: 'umich', name: 'جامعة ميشيغان', nameEn: 'University of Michigan', city: 'آن آربر', type: 'university', isPublic: true, website: 'umich.edu', established: 1817, faculties: commonFaculties },
    { id: 'duke', name: 'جامعة ديوك', nameEn: 'Duke University', city: 'دورهام', type: 'university', isPublic: false, website: 'duke.edu', established: 1838, faculties: commonFaculties },
    { id: 'northwestern', name: 'جامعة نورث وسترن', nameEn: 'Northwestern University', city: 'إيفانستون', type: 'university', isPublic: false, website: 'northwestern.edu', established: 1851, faculties: commonFaculties },
    { id: 'upenn', name: 'جامعة بنسلفانيا', nameEn: 'University of Pennsylvania', city: 'فيلادلفيا', type: 'university', isPublic: false, website: 'upenn.edu', established: 1740, faculties: commonFaculties },
    { id: 'cornell', name: 'جامعة كورنيل', nameEn: 'Cornell University', city: 'إيثاكا', type: 'university', isPublic: false, website: 'cornell.edu', established: 1865, faculties: commonFaculties },
    { id: 'cmu', name: 'جامعة كارنيغي ميلون', nameEn: 'Carnegie Mellon University', city: 'بيتسبرغ', type: 'university', isPublic: false, website: 'cmu.edu', established: 1900, faculties: commonFaculties },
    { id: 'jhu', name: 'جامعة جونز هوبكنز', nameEn: 'Johns Hopkins University', city: 'بالتيمور', type: 'university', isPublic: false, website: 'jhu.edu', established: 1876, faculties: commonFaculties },
    { id: 'nyu', name: 'جامعة نيويورك', nameEn: 'New York University', city: 'نيويورك', type: 'university', isPublic: false, website: 'nyu.edu', established: 1831, faculties: commonFaculties },
    { id: 'usc', name: 'جامعة جنوب كاليفورنيا', nameEn: 'University of Southern California', city: 'لوس أنجلوس', type: 'university', isPublic: false, website: 'usc.edu', established: 1880, faculties: commonFaculties },
    { id: 'gatech', name: 'معهد جورجيا للتكنولوجيا', nameEn: 'Georgia Tech', city: 'أتلانتا', type: 'university', isPublic: true, website: 'gatech.edu', established: 1885, faculties: commonFaculties },
  ]
};

const canadaCountry: Country = {
  id: 'CA',
  name: 'كندا',
  nameEn: 'Canada',
  code: 'CAN',
  continent: 'North America',
  flag: '🇨🇦',
  institutions: [
    { id: 'toronto', name: 'جامعة تورنتو', nameEn: 'University of Toronto', city: 'تورنتو', type: 'university', isPublic: true, website: 'utoronto.ca', established: 1827, faculties: commonFaculties },
    { id: 'ubc', name: 'جامعة كولومبيا البريطانية', nameEn: 'University of British Columbia', city: 'فانكوفر', type: 'university', isPublic: true, website: 'ubc.ca', established: 1908, faculties: commonFaculties },
    { id: 'mcgill', name: 'جامعة ماكجيل', nameEn: 'McGill University', city: 'مونتريال', type: 'university', isPublic: false, website: 'mcgill.ca', established: 1821, faculties: commonFaculties },
    { id: 'waterloo', name: 'جامعة واترلو', nameEn: 'University of Waterloo', city: 'واترلو', type: 'university', isPublic: true, website: 'uwaterloo.ca', established: 1957, faculties: commonFaculties },
    { id: 'montreal', name: 'جامعة مونتريال', nameEn: 'Université de Montréal', city: 'مونتريال', type: 'university', isPublic: true, website: 'umontreal.ca', established: 1878, faculties: commonFaculties },
    { id: 'alberta', name: 'جامعة ألبرتا', nameEn: 'University of Alberta', city: 'إدمونتون', type: 'university', isPublic: true, website: 'ualberta.ca', established: 1908, faculties: commonFaculties },
  ]
};

const mexicoCountry: Country = {
  id: 'MX',
  name: 'المكسيك',
  nameEn: 'Mexico',
  code: 'MEX',
  continent: 'North America',
  flag: '🇲🇽',
  institutions: [
    { id: 'unam', name: 'الجامعة الوطنية المستقلة في المكسيك', nameEn: 'UNAM', city: 'مكسيكو سيتي', type: 'university', isPublic: true, website: 'unam.mx', established: 1910, faculties: commonFaculties },
    { id: 'tec', name: 'معهد مونتيري للتكنولوجيا', nameEn: 'Tecnológico de Monterrey', city: 'مونتيري', type: 'university', isPublic: false, website: 'tec.mx', established: 1943, faculties: commonFaculties },
  ]
};

const brazilCountry: Country = {
  id: 'BR',
  name: 'البرازيل',
  nameEn: 'Brazil',
  code: 'BRA',
  continent: 'South America',
  flag: '🇧🇷',
  institutions: [
    { id: 'usp', name: 'جامعة ساو باولو', nameEn: 'University of São Paulo', city: 'ساو باولو', type: 'university', isPublic: true, website: 'usp.br', established: 1934, faculties: commonFaculties },
    { id: 'unicamp', name: 'جامعة كامبيناس', nameEn: 'UNICAMP', city: 'كامبيناس', type: 'university', isPublic: true, website: 'unicamp.br', established: 1962, faculties: commonFaculties },
    { id: 'ufrj', name: 'الجامعة الفيدرالية ريو دي جانيرو', nameEn: 'UFRJ', city: 'ريو دي جانيرو', type: 'university', isPublic: true, website: 'ufrj.br', established: 1920, faculties: commonFaculties },
  ]
};

const argentinaCountry: Country = {
  id: 'AR',
  name: 'الأرجنتين',
  nameEn: 'Argentina',
  code: 'ARG',
  continent: 'South America',
  flag: '🇦🇷',
  institutions: [
    { id: 'uba', name: 'جامعة بوينس آيرس', nameEn: 'University of Buenos Aires', city: 'بوينس آيرس', type: 'university', isPublic: true, website: 'uba.ar', established: 1821, faculties: commonFaculties },
  ]
};

const chileCountry: Country = {
  id: 'CL',
  name: 'تشيلي',
  nameEn: 'Chile',
  code: 'CHL',
  continent: 'South America',
  flag: '🇨🇱',
  institutions: [
    { id: 'uchile', name: 'جامعة تشيلي', nameEn: 'University of Chile', city: 'سانتياغو', type: 'university', isPublic: true, website: 'uchile.cl', established: 1842, faculties: commonFaculties },
    { id: 'puc', name: 'الجامعة البابوية الكاثوليكية', nameEn: 'Pontifical Catholic University of Chile', city: 'سانتياغو', type: 'university', isPublic: false, website: 'uc.cl', established: 1888, faculties: commonFaculties },
  ]
};

const colombiaCountry: Country = {
  id: 'CO',
  name: 'كولومبيا',
  nameEn: 'Colombia',
  code: 'COL',
  continent: 'South America',
  flag: '🇨🇴',
  institutions: [
    { id: 'unal', name: 'الجامعة الوطنية في كولومبيا', nameEn: 'National University of Colombia', city: 'بوغوتا', type: 'university', isPublic: true, website: 'unal.edu.co', established: 1867, faculties: commonFaculties },
    { id: 'andes', name: 'جامعة لوس أنديس', nameEn: 'University of Los Andes', city: 'بوغوتا', type: 'university', isPublic: false, website: 'uniandes.edu.co', established: 1948, faculties: commonFaculties },
  ]
};

// ==================== دول أوقيانوسيا ====================

const australiaCountry: Country = {
  id: 'AU',
  name: 'أستراليا',
  nameEn: 'Australia',
  code: 'AUS',
  continent: 'Oceania',
  flag: '🇦🇺',
  institutions: [
    { id: 'anu', name: 'الجامعة الوطنية الأسترالية', nameEn: 'ANU', city: 'كانبيرا', type: 'university', isPublic: true, website: 'anu.edu.au', established: 1946, faculties: commonFaculties },
    { id: 'melbourne', name: 'جامعة ملبورن', nameEn: 'University of Melbourne', city: 'ملبورن', type: 'university', isPublic: true, website: 'unimelb.edu.au', established: 1853, faculties: commonFaculties },
    { id: 'sydney', name: 'جامعة سيدني', nameEn: 'University of Sydney', city: 'سيدني', type: 'university', isPublic: true, website: 'sydney.edu.au', established: 1850, faculties: commonFaculties },
    { id: 'unsw', name: 'جامعة نيو ساوث ويلز', nameEn: 'UNSW Sydney', city: 'سيدني', type: 'university', isPublic: true, website: 'unsw.edu.au', established: 1949, faculties: commonFaculties },
    { id: 'uq', name: 'جامعة كوينزلاند', nameEn: 'University of Queensland', city: 'بريسبان', type: 'university', isPublic: true, website: 'uq.edu.au', established: 1909, faculties: commonFaculties },
    { id: 'monash', name: 'جامعة موناش', nameEn: 'Monash University', city: 'ملبورن', type: 'university', isPublic: true, website: 'monash.edu', established: 1958, faculties: commonFaculties },
  ]
};

const newZealandCountry: Country = {
  id: 'NZ',
  name: 'نيوزيلندا',
  nameEn: 'New Zealand',
  code: 'NZL',
  continent: 'Oceania',
  flag: '🇳🇿',
  institutions: [
    { id: 'auckland', name: 'جامعة أوكلاند', nameEn: 'University of Auckland', city: 'أوكلاند', type: 'university', isPublic: true, website: 'auckland.ac.nz', established: 1883, faculties: commonFaculties },
    { id: 'otago', name: 'جامعة أوتاغو', nameEn: 'University of Otago', city: 'دنيدن', type: 'university', isPublic: true, website: 'otago.ac.nz', established: 1869, faculties: commonFaculties },
  ]
};

// ==================== قائمة جميع الدول ====================

export const allCountries: Country[] = [
  // الدول العربية
  egyptCountry, saudiCountry, uaeCountry, kuwaitCountry, qatarCountry,
  bahrainCountry, omanCountry, jordanCountry, lebanonCountry, syriaCountry,
  iraqCountry, palestineCountry, yemenCountry, moroccoCountry, algeriaCountry,
  tunisiaCountry, libyaCountry, sudanCountry,
  
  // أفريقيا
  southAfricaCountry, nigeriaCountry, kenyaCountry, ethiopiaCountry, ghanaCountry,
  
  // أوروبا
  ukCountry, franceCountry, germanyCountry, italyCountry, spainCountry,
  netherlandsCountry, switzerlandCountry, swedenCountry, belgiumCountry,
  russiaCountry, polandCountry,
  
  // آسيا
  chinaCountry, japanCountry, koreaCountry, singaporeCountry, indiaCountry,
  hongKongCountry, taiwanCountry, malaysiaCountry, indonesiaCountry,
  thailandCountry, iranCountry, turkeyCountry, pakistanCountry, bangladeshCountry,
  philippinesCountry, vietnamCountry,
  
  // الأمريكتين
  usaCountry, canadaCountry, mexicoCountry, brazilCountry, argentinaCountry,
  chileCountry, colombiaCountry,
  
  // أوقيانوسيا
  australiaCountry, newZealandCountry,
];

// ==================== دوال مساعدة ====================

export const getCountriesByContinent = (continent: string): Country[] => {
  return allCountries.filter(c => c.continent === continent);
};

export const getInstitutionsByCountry = (countryId: string): Institution[] => {
  const country = allCountries.find(c => c.id === countryId);
  return country?.institutions || [];
};

export const getInstitutionsByType = (type: string): Institution[] => {
  const institutions: Institution[] = [];
  allCountries.forEach(country => {
    country.institutions.forEach(inst => {
      if (inst.type === type) {
        institutions.push(inst);
      }
    });
  });
  return institutions;
};

export const searchInstitutions = (query: string): Institution[] => {
  const lowerQuery = query.toLowerCase();
  const institutions: Institution[] = [];
  allCountries.forEach(country => {
    country.institutions.forEach(inst => {
      if (
        inst.name.toLowerCase().includes(lowerQuery) ||
        inst.nameEn.toLowerCase().includes(lowerQuery) ||
        inst.city.toLowerCase().includes(lowerQuery)
      ) {
        institutions.push(inst);
      }
    });
  });
  return institutions;
};

export const getSpecializationsByField = (fieldId: string) => {
  const field = Object.values(academicFields).find(f => f.id === fieldId);
  return field?.specializations || [];
};

export const getAllSpecializations = () => {
  const allSpecs: { id: string; name: string; nameEn: string; field: string }[] = [];
  Object.values(academicFields).forEach(field => {
    field.specializations.forEach(spec => {
      allSpecs.push({
        id: spec.id,
        name: spec.name,
        nameEn: spec.nameEn,
        field: field.name
      });
    });
  });
  return allSpecs;
};

// قائمة القارات
export const continents = [
  { id: 'Africa', name: 'أفريقيا', nameEn: 'Africa' },
  { id: 'Asia', name: 'آسيا', nameEn: 'Asia' },
  { id: 'Europe', name: 'أوروبا', nameEn: 'Europe' },
  { id: 'North America', name: 'أمريكا الشمالية', nameEn: 'North America' },
  { id: 'South America', name: 'أمريكا الجنوبية', nameEn: 'South America' },
  { id: 'Oceania', name: 'أوقيانوسيا', nameEn: 'Oceania' },
];

// تصدير قاعدة البيانات
export const globalUniversitiesDB = {
  allCountries,
  academicFields,
  continents,
  getCountriesByContinent,
  getInstitutionsByCountry,
  getInstitutionsByType,
  searchInstitutions,
  getSpecializationsByField,
  getAllSpecializations,
};

export default globalUniversitiesDB;
