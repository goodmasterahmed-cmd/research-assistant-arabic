// قاعدة بيانات شاملة للجامعات والمعاهد والمراكز البحثية على مستوى العالم

export interface FacultySpecialization {
  name: string;
  nameEn: string;
}

export interface Faculty {
  name: string;
  nameEn: string;
  specializations: FacultySpecialization[];
}

export interface University {
  id: string;
  name: string;
  nameEn: string;
  country: string;
  city?: string;
  type: 'حكومية' | 'أهلية' | 'خاصة' | 'معهد' | 'مركز بحثي' | 'جامعة دولية';
  website?: string;
  ranking?: number;
  faculties: Faculty[];
}

// ==================== مصر ====================

// جميع جامعات مصر الحكومية (27 جامعة)
export const egyptianGovernmentUniversities: University[] = [
  {
    id: 'cairo-uni',
    name: 'جامعة القاهرة',
    nameEn: 'Cairo University',
    country: 'مصر',
    city: 'القاهرة',
    type: 'حكومية',
    website: 'cu.edu.eg',
    ranking: 1,
    faculties: [
      {
        name: 'كلية العلوم',
        nameEn: 'Faculty of Science',
        specializations: [
          { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
          { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
          { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
          { name: 'قسم الجيولوجيا', nameEn: 'Geology Department' },
          { name: 'قسم النبات والميكروبيولوجي', nameEn: 'Botany and Microbiology Department' },
          { name: 'قسم الحيوان', nameEn: 'Zoology Department' },
          { name: 'قسم الفلك', nameEn: 'Astronomy Department' },
          { name: 'قسم علوم البيئة', nameEn: 'Environmental Sciences Department' },
          { name: 'قسم الكيمياء الحيوية', nameEn: 'Biochemistry Department' },
          { name: 'قسم الوراثة', nameEn: 'Genetics Department' },
        ]
      },
      {
        name: 'كلية الهندسة',
        nameEn: 'Faculty of Engineering',
        specializations: [
          { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
          { name: 'قسم الهندسة المعمارية', nameEn: 'Architecture Department' },
          { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
          { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
          { name: 'قسم هندسة الحاسب الآلي', nameEn: 'Computer Engineering Department' },
          { name: 'قسم هندسة الطيران', nameEn: 'Aerospace Engineering Department' },
          { name: 'قسم هندسة الاتصالات', nameEn: 'Communications Engineering Department' },
          { name: 'قسم الهندسة الطبية', nameEn: 'Biomedical Engineering Department' },
          { name: 'قسم هندسة التعدين', nameEn: 'Mining Engineering Department' },
          { name: 'قسم الهندسة النووية', nameEn: 'Nuclear Engineering Department' },
          { name: 'قسم الهندسة الكيميائية', nameEn: 'Chemical Engineering Department' },
          { name: 'قسم هندسة البترول', nameEn: 'Petroleum Engineering Department' },
        ]
      },
      {
        name: 'كلية الطب',
        nameEn: 'Faculty of Medicine',
        specializations: [
          { name: 'قسم الجراحة العامة', nameEn: 'General Surgery Department' },
          { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine Department' },
          { name: 'قسم طب الأطفال', nameEn: 'Pediatrics Department' },
          { name: 'قسم النساء والتوليد', nameEn: 'Obstetrics and Gynecology Department' },
          { name: 'قسم الأمراض الجلدية', nameEn: 'Dermatology Department' },
          { name: 'قسم طب العيون', nameEn: 'Ophthalmology Department' },
          { name: 'قسم الأنف والأذن والحنجرة', nameEn: 'ENT Department' },
          { name: 'قسم الطب النفسي', nameEn: 'Psychiatry Department' },
          { name: 'قسم الأشعة التشخيصية', nameEn: 'Diagnostic Radiology Department' },
          { name: 'قسم التخدير', nameEn: 'Anesthesiology Department' },
          { name: 'قسم الطب الشرعي', nameEn: 'Forensic Medicine Department' },
          { name: 'قسم الأمراض العصبية', nameEn: 'Neurology Department' },
          { name: 'قسم جراحة العظام', nameEn: 'Orthopedic Surgery Department' },
          { name: 'قسم جراحة المسالك البولية', nameEn: 'Urology Department' },
          { name: 'قسم أمراض القلب', nameEn: 'Cardiology Department' },
          { name: 'قسم طب الأسرة', nameEn: 'Family Medicine Department' },
        ]
      },
      {
        name: 'كلية الصيدلة',
        nameEn: 'Faculty of Pharmacy',
        specializations: [
          { name: 'قسم الصيدلانيات', nameEn: 'Pharmaceutics Department' },
          { name: 'قسم العقاقير', nameEn: 'Pharmacognosy Department' },
          { name: 'قسم الكيمياء الصيدلية', nameEn: 'Pharmaceutical Chemistry Department' },
          { name: 'قسم الصيدلة السريرية', nameEn: 'Clinical Pharmacy Department' },
          { name: 'قسم الميكروبيولوجيا الصيدلية', nameEn: 'Pharmaceutical Microbiology Department' },
          { name: 'قسم الصيدلة الصناعية', nameEn: 'Industrial Pharmacy Department' },
          { name: 'قسم العقاقير والنباتات الطبية', nameEn: 'Pharmacognosy and Medicinal Plants Department' },
        ]
      },
      {
        name: 'كلية طب الأسنان',
        nameEn: 'Faculty of Oral and Dental Medicine',
        specializations: [
          { name: 'قسم جراحة الفم والفكين', nameEn: 'Oral and Maxillofacial Surgery Department' },
          { name: 'قسم طب الفم', nameEn: 'Oral Medicine Department' },
          { name: 'قسم التقويم', nameEn: 'Orthodontics Department' },
          { name: 'قسم حشوات الأسنان', nameEn: 'Conservative Dentistry Department' },
          { name: 'قسم التعويضات السنية', nameEn: 'Prosthodontics Department' },
          { name: 'قسم طب أسنان الأطفال', nameEn: 'Pediatric Dentistry Department' },
          { name: 'قسم أمراض اللثة', nameEn: 'Periodontology Department' },
        ]
      },
      {
        name: 'كلية الطب البيطري',
        nameEn: 'Faculty of Veterinary Medicine',
        specializations: [
          { name: 'قسم التشريح', nameEn: 'Anatomy Department' },
          { name: 'قسم الفسيولوجيا', nameEn: 'Physiology Department' },
          { name: 'قسم الميكروبيولوجيا', nameEn: 'Microbiology Department' },
          { name: 'قسم الأمراض', nameEn: 'Pathology Department' },
          { name: 'قسم الجراحة', nameEn: 'Surgery Department' },
          { name: 'قسم الطب الشرعي', nameEn: 'Forensic Medicine Department' },
          { name: 'قسم طب الدواجن', nameEn: 'Poultry Diseases Department' },
          { name: 'قسم الألبان', nameEn: 'Dairy Science Department' },
          { name: 'قسم الرعاية الصحية', nameEn: 'Animal Health Care Department' },
        ]
      },
      {
        name: 'كلية الزراعة',
        nameEn: 'Faculty of Agriculture',
        specializations: [
          { name: 'قسم المحاصيل', nameEn: 'Agronomy Department' },
          { name: 'قسم البساتين', nameEn: 'Horticulture Department' },
          { name: 'قسم وقاية النبات', nameEn: 'Plant Protection Department' },
          { name: 'قسم التربة والمياه', nameEn: 'Soil and Water Sciences Department' },
          { name: 'قسم الإنتاج الحيواني', nameEn: 'Animal Production Department' },
          { name: 'قسم الاقتصاد الزراعي', nameEn: 'Agricultural Economics Department' },
          { name: 'قسم الصناعات الغذائية', nameEn: 'Food Science and Technology Department' },
          { name: 'قسم الوراثة', nameEn: 'Genetics Department' },
          { name: 'قسم الإنتاج الداجني', nameEn: 'Poultry Production Department' },
        ]
      },
      {
        name: 'كلية التربية',
        nameEn: 'Faculty of Education',
        specializations: [
          { name: 'قسم المناهج وطرق التدريس', nameEn: 'Curriculum and Instruction Department' },
          { name: 'قسم علم النفس التربوي', nameEn: 'Educational Psychology Department' },
          { name: 'قسم أصول التربية', nameEn: 'Foundations of Education Department' },
          { name: 'قسم الإدارة التربوية', nameEn: 'Educational Administration Department' },
          { name: 'قسم التربية المقارنة', nameEn: 'Comparative Education Department' },
          { name: 'قسم التربية الخاصة', nameEn: 'Special Education Department' },
          { name: 'قسم تكنولوجيا التعليم', nameEn: 'Educational Technology Department' },
          { name: 'قسم علم النفس الإرشادي', nameEn: 'Counseling Psychology Department' },
        ]
      },
      {
        name: 'كلية الآداب',
        nameEn: 'Faculty of Arts',
        specializations: [
          { name: 'قسم اللغة العربية', nameEn: 'Arabic Language Department' },
          { name: 'قسم اللغة الإنجليزية', nameEn: 'English Language Department' },
          { name: 'قسم اللغة الفرنسية', nameEn: 'French Language Department' },
          { name: 'قسم اللغة الألمانية', nameEn: 'German Language Department' },
          { name: 'قسم التاريخ', nameEn: 'History Department' },
          { name: 'قسم الجغرافيا', nameEn: 'Geography Department' },
          { name: 'قسم الفلسفة', nameEn: 'Philosophy Department' },
          { name: 'قسم علم الاجتماع', nameEn: 'Sociology Department' },
          { name: 'قسم علم النفس', nameEn: 'Psychology Department' },
          { name: 'قسم الإعلام', nameEn: 'Mass Communication Department' },
          { name: 'قسم المكتبات والمعلومات', nameEn: 'Library and Information Science Department' },
          { name: 'قسم الآثار الإسلامية', nameEn: 'Islamic Archaeology Department' },
          { name: 'قسم اللغات الشرقية', nameEn: 'Oriental Languages Department' },
        ]
      },
      {
        name: 'كلية الحقوق',
        nameEn: 'Faculty of Law',
        specializations: [
          { name: 'قسم القانون المدني', nameEn: 'Civil Law Department' },
          { name: 'قسم القانون الجنائي', nameEn: 'Criminal Law Department' },
          { name: 'قسم القانون العام', nameEn: 'Public Law Department' },
          { name: 'قسم القانون الدولي', nameEn: 'International Law Department' },
          { name: 'قسم القانون التجاري', nameEn: 'Commercial Law Department' },
          { name: 'قسم الفقه الإسلامي', nameEn: 'Islamic Jurisprudence Department' },
          { name: 'قسم القانون البحري', nameEn: 'Maritime Law Department' },
          { name: 'قسم القانون الدستوري', nameEn: 'Constitutional Law Department' },
        ]
      },
      {
        name: 'كلية التجارة',
        nameEn: 'Faculty of Commerce',
        specializations: [
          { name: 'قسم المحاسبة', nameEn: 'Accounting Department' },
          { name: 'قسم إدارة الأعمال', nameEn: 'Business Administration Department' },
          { name: 'قسم الاقتصاد', nameEn: 'Economics Department' },
          { name: 'قسم الإحصاء', nameEn: 'Statistics Department' },
          { name: 'قسم العلوم السياسية', nameEn: 'Political Science Department' },
          { name: 'قسم التأمين', nameEn: 'Insurance Department' },
          { name: 'قسم الإدارة المالية', nameEn: 'Financial Management Department' },
          { name: 'قسم نظم المعلومات الإدارية', nameEn: 'Management Information Systems Department' },
        ]
      },
      {
        name: 'كلية الاقتصاد والعلوم السياسية',
        nameEn: 'Faculty of Economics and Political Science',
        specializations: [
          { name: 'قسم الاقتصاد', nameEn: 'Economics Department' },
          { name: 'قسم العلوم السياسية', nameEn: 'Political Science Department' },
          { name: 'قسم الإحصاء', nameEn: 'Statistics Department' },
          { name: 'قسم العلوم الاكتوارية', nameEn: 'Actuarial Science Department' },
          { name: 'قسم المالية العامة', nameEn: 'Public Finance Department' },
        ]
      },
      {
        name: 'كلية الإعلام',
        nameEn: 'Faculty of Mass Communication',
        specializations: [
          { name: 'قسم الصحافة', nameEn: 'Journalism Department' },
          { name: 'قسم الإذاعة والتلفزيون', nameEn: 'Radio and Television Department' },
          { name: 'قسم العلاقات العامة', nameEn: 'Public Relations Department' },
          { name: 'قسم الاتصال الاستراتيجي', nameEn: 'Strategic Communication Department' },
          { name: 'قسم الإعلام الرقمي', nameEn: 'Digital Media Department' },
        ]
      },
      {
        name: 'كلية دار العلوم',
        nameEn: 'Faculty of Dar Al-Ulum',
        specializations: [
          { name: 'قسم اللغة العربية', nameEn: 'Arabic Language Department' },
          { name: 'قسم العلوم الإسلامية', nameEn: 'Islamic Studies Department' },
          { name: 'قسم اللغات الشرقية', nameEn: 'Oriental Languages Department' },
          { name: 'قسم الدراسات القرآنية', nameEn: 'Quranic Studies Department' },
        ]
      },
      {
        name: 'كلية الخدمة الاجتماعية',
        nameEn: 'Faculty of Social Work',
        specializations: [
          { name: 'قسم خدمة الفرد', nameEn: 'Social Casework Department' },
          { name: 'قسم تنظيم المجتمع', nameEn: 'Community Organization Department' },
          { name: 'قسم الإدارة الاجتماعية', nameEn: 'Social Administration Department' },
          { name: 'قسم التخطيط الاجتماعي', nameEn: 'Social Planning Department' },
        ]
      },
      {
        name: 'كلية الآثار',
        nameEn: 'Faculty of Archaeology',
        specializations: [
          { name: 'قسم الآثار المصرية', nameEn: 'Egyptian Archaeology Department' },
          { name: 'قسم الآثار الإسلامية', nameEn: 'Islamic Archaeology Department' },
          { name: 'قسم الآثار اليونانية والرومانية', nameEn: 'Greco-Roman Archaeology Department' },
          { name: 'قسم ترميم الآثار', nameEn: 'Archaeological Conservation Department' },
          { name: 'قسم الآثار القبطية', nameEn: 'Coptic Archaeology Department' },
          { name: 'قسم المتاحفات', nameEn: 'Museology Department' },
        ]
      },
      {
        name: 'كلية التمريض',
        nameEn: 'Faculty of Nursing',
        specializations: [
          { name: 'قسم التمريض الباطني الجراحي', nameEn: 'Medical-Surgical Nursing Department' },
          { name: 'قسم تمريض الأطفال', nameEn: 'Pediatric Nursing Department' },
          { name: 'قسم تمريض الصحة النفسية', nameEn: 'Mental Health Nursing Department' },
          { name: 'قسم تمريض صحة المجتمع', nameEn: 'Community Health Nursing Department' },
          { name: 'قسم تمريض النساء والتوليد', nameEn: 'Obstetric and Gynecological Nursing Department' },
          { name: 'قسم إدارة التمريض', nameEn: 'Nursing Administration Department' },
        ]
      },
      {
        name: 'كلية العلاج الطبيعي',
        nameEn: 'Faculty of Physical Therapy',
        specializations: [
          { name: 'قسم العلاج الطبيعي للجهاز الحركي', nameEn: 'Musculoskeletal Physical Therapy Department' },
          { name: 'قسم العلاج الطبيعي للأمراض الباطنية', nameEn: 'Internal Medicine Physical Therapy Department' },
          { name: 'قسم العلاج الطبيعي للأطفال', nameEn: 'Pediatric Physical Therapy Department' },
          { name: 'قسم العلاج الطبيعي للقلب والصدر', nameEn: 'Cardiopulmonary Physical Therapy Department' },
          { name: 'قسم العلاج الطبيعي للنساء', nameEn: 'Women\'s Health Physical Therapy Department' },
        ]
      },
      {
        name: 'كلية الحاسبات والمعلومات',
        nameEn: 'Faculty of Computers and Information',
        specializations: [
          { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
          { name: 'قسم نظم المعلومات', nameEn: 'Information Systems Department' },
          { name: 'قسم الذكاء الاصطناعي', nameEn: 'Artificial Intelligence Department' },
          { name: 'قسم هندسة البرمجيات', nameEn: 'Software Engineering Department' },
          { name: 'قسم علوم البيانات', nameEn: 'Data Science Department' },
          { name: 'قسم أمن المعلومات', nameEn: 'Information Security Department' },
        ]
      },
      {
        name: 'كلية الفنون التطبيقية',
        nameEn: 'Faculty of Applied Arts',
        specializations: [
          { name: 'قسم التصميم الصناعي', nameEn: 'Industrial Design Department' },
          { name: 'قسم التصميم الجرافيكي', nameEn: 'Graphic Design Department' },
          { name: 'قسم الديكور', nameEn: 'Interior Design Department' },
          { name: 'قسم الفوتوغرافيا', nameEn: 'Photography Department' },
          { name: 'قسم تصميم الأزياء', nameEn: 'Fashion Design Department' },
          { name: 'قسم تصميم المنتجات', nameEn: 'Product Design Department' },
        ]
      },
      {
        name: 'كلية الفنون الجميلة',
        nameEn: 'Faculty of Fine Arts',
        specializations: [
          { name: 'قسم الرسم والتصوير', nameEn: 'Painting Department' },
          { name: 'قسم النحت', nameEn: 'Sculpture Department' },
          { name: 'قسم العمارة', nameEn: 'Architecture Department' },
          { name: 'قسم الفنون التشكيلية', nameEn: 'Plastic Arts Department' },
          { name: 'قسم الجرافيك', nameEn: 'Graphic Arts Department' },
          { name: 'قسم الفنون المتعددة', nameEn: 'Multimedia Arts Department' },
        ]
      },
      {
        name: 'كلية التخطيط الإقليمي والعمراني',
        nameEn: 'Faculty of Regional and Urban Planning',
        specializations: [
          { name: 'قسم التخطيط الإقليمي', nameEn: 'Regional Planning Department' },
          { name: 'قسم التخطيط العمراني', nameEn: 'Urban Planning Department' },
          { name: 'قسم الإسكان', nameEn: 'Housing Department' },
          { name: 'قسم البيئة الحضرية', nameEn: 'Urban Environment Department' },
        ]
      },
    ],
  },
  {
    id: 'alexandria-uni',
    name: 'جامعة الإسكندرية',
    nameEn: 'Alexandria University',
    country: 'مصر',
    city: 'الإسكندرية',
    type: 'حكومية',
    website: 'alexu.edu.eg',
    ranking: 2,
    faculties: [
      { name: 'كلية العلوم', nameEn: 'Faculty of Science', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
        { name: 'قسم الجيولوجيا', nameEn: 'Geology Department' },
        { name: 'قسم علم البحار', nameEn: 'Oceanography Department' },
        { name: 'قسم علوم البحار', nameEn: 'Marine Sciences Department' },
        { name: 'قسم الكيمياء الحيوية', nameEn: 'Biochemistry Department' },
        { name: 'قسم الفيزياء الحيوية', nameEn: 'Biophysics Department' },
      ]},
      { name: 'كلية الهندسة', nameEn: 'Faculty of Engineering', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة المعمارية', nameEn: 'Architecture Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
        { name: 'قسم هندسة المنسوجات', nameEn: 'Textile Engineering Department' },
        { name: 'قسم الهندسة البحرية', nameEn: 'Marine Engineering Department' },
        { name: 'قسم هندسة الإنتاج', nameEn: 'Production Engineering Department' },
        { name: 'قسم هندسة الحاسب الآلي', nameEn: 'Computer Engineering Department' },
        { name: 'قسم الهندسة النووية والإشعاعية', nameEn: 'Nuclear and Radiological Engineering Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'Faculty of Medicine', specializations: [
        { name: 'قسم الجراحة العامة', nameEn: 'General Surgery Department' },
        { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine Department' },
        { name: 'قسم طب الأطفال', nameEn: 'Pediatrics Department' },
        { name: 'قسم النساء والتوليد', nameEn: 'Obstetrics and Gynecology Department' },
        { name: 'قسم الأمراض الجلدية', nameEn: 'Dermatology Department' },
        { name: 'قسم الطب النفسي', nameEn: 'Psychiatry Department' },
        { name: 'قسم الأشعة', nameEn: 'Radiology Department' },
        { name: 'قسم جراحة العظام', nameEn: 'Orthopedic Surgery Department' },
      ]},
      { name: 'كلية الصيدلة', nameEn: 'Faculty of Pharmacy', specializations: [
        { name: 'قسم الصيدلانيات', nameEn: 'Pharmaceutics Department' },
        { name: 'قسم العقاقير', nameEn: 'Pharmacognosy Department' },
        { name: 'قسم الكيمياء الصيدلية', nameEn: 'Pharmaceutical Chemistry Department' },
        { name: 'قسم الصيدلة السريرية', nameEn: 'Clinical Pharmacy Department' },
      ]},
      { name: 'كلية طب الأسنان', nameEn: 'Faculty of Dentistry', specializations: [
        { name: 'قسم جراحة الفم', nameEn: 'Oral Surgery Department' },
        { name: 'قسم التقويم', nameEn: 'Orthodontics Department' },
        { name: 'قسم التعويضات السنية', nameEn: 'Prosthodontics Department' },
        { name: 'قسم حشوات الأسنان', nameEn: 'Conservative Dentistry Department' },
      ]},
      { name: 'كلية الطب البيطري', nameEn: 'Faculty of Veterinary Medicine', specializations: [
        { name: 'قسم التشريح', nameEn: 'Anatomy Department' },
        { name: 'قسم الأمراض', nameEn: 'Pathology Department' },
        { name: 'قسم الجراحة', nameEn: 'Surgery Department' },
        { name: 'قسم الميكروبيولوجيا', nameEn: 'Microbiology Department' },
      ]},
      { name: 'كلية الزراعة', nameEn: 'Faculty of Agriculture', specializations: [
        { name: 'قسم المحاصيل', nameEn: 'Agronomy Department' },
        { name: 'قسم البساتين', nameEn: 'Horticulture Department' },
        { name: 'قسم الإنتاج الحيواني', nameEn: 'Animal Production Department' },
        { name: 'قسم الصناعات الغذائية', nameEn: 'Food Science Department' },
        { name: 'قسم وقاية النبات', nameEn: 'Plant Protection Department' },
      ]},
      { name: 'كلية التربية', nameEn: 'Faculty of Education', specializations: [
        { name: 'قسم المناهج وطرق التدريس', nameEn: 'Curriculum and Instruction Department' },
        { name: 'قسم علم النفس التربوي', nameEn: 'Educational Psychology Department' },
        { name: 'قسم التربية الخاصة', nameEn: 'Special Education Department' },
        { name: 'قسم الإدارة التربوية', nameEn: 'Educational Administration Department' },
      ]},
      { name: 'كلية الآداب', nameEn: 'Faculty of Arts', specializations: [
        { name: 'قسم اللغة العربية', nameEn: 'Arabic Language Department' },
        { name: 'قسم اللغة الإنجليزية', nameEn: 'English Language Department' },
        { name: 'قسم التاريخ', nameEn: 'History Department' },
        { name: 'قسم الجغرافيا', nameEn: 'Geography Department' },
        { name: 'قسم الفلسفة', nameEn: 'Philosophy Department' },
        { name: 'قسم علم الاجتماع', nameEn: 'Sociology Department' },
        { name: 'قسم علم النفس', nameEn: 'Psychology Department' },
      ]},
      { name: 'كلية الحقوق', nameEn: 'Faculty of Law', specializations: [
        { name: 'قسم القانون المدني', nameEn: 'Civil Law Department' },
        { name: 'قسم القانون الجنائي', nameEn: 'Criminal Law Department' },
        { name: 'قسم القانون العام', nameEn: 'Public Law Department' },
        { name: 'قسم القانون الدولي', nameEn: 'International Law Department' },
      ]},
      { name: 'كلية التجارة', nameEn: 'Faculty of Commerce', specializations: [
        { name: 'قسم المحاسبة', nameEn: 'Accounting Department' },
        { name: 'قسم إدارة الأعمال', nameEn: 'Business Administration Department' },
        { name: 'قسم الاقتصاد', nameEn: 'Economics Department' },
        { name: 'قسم الإحصاء', nameEn: 'Statistics Department' },
      ]},
      { name: 'كلية التمريض', nameEn: 'Faculty of Nursing', specializations: [
        { name: 'قسم التمريض الباطني الجراحي', nameEn: 'Medical-Surgical Nursing Department' },
        { name: 'قسم تمريض الأطفال', nameEn: 'Pediatric Nursing Department' },
        { name: 'قسم تمريض صحة المجتمع', nameEn: 'Community Health Nursing Department' },
      ]},
      { name: 'كلية السياحة والفنادق', nameEn: 'Faculty of Tourism and Hotels', specializations: [
        { name: 'قسم السياحة', nameEn: 'Tourism Department' },
        { name: 'قسم الفنادق', nameEn: 'Hotel Management Department' },
        { name: 'قسم الإرشاد السياحي', nameEn: 'Tour Guiding Department' },
      ]},
      { name: 'كلية التربية الرياضية', nameEn: 'Faculty of Physical Education', specializations: [
        { name: 'قسم التدريب الرياضي', nameEn: 'Sports Training Department' },
        { name: 'قسم الإدارة الرياضية', nameEn: 'Sports Management Department' },
        { name: 'قسم العلاج الطبيعي الرياضي', nameEn: 'Sports Physical Therapy Department' },
      ]},
      { name: 'كلية الفنون الجميلة', nameEn: 'Faculty of Fine Arts', specializations: [
        { name: 'قسم الرسم والتصوير', nameEn: 'Painting Department' },
        { name: 'قسم النحت', nameEn: 'Sculpture Department' },
        { name: 'قسم العمارة', nameEn: 'Architecture Department' },
        { name: 'قسم التصميم الجرافيكي', nameEn: 'Graphic Design Department' },
      ]},
      { name: 'كلية التربية النوعية', nameEn: 'Faculty of Specific Education', specializations: [
        { name: 'قسم التربية الموسيقية', nameEn: 'Music Education Department' },
        { name: 'قسم التربية الفنية', nameEn: 'Art Education Department' },
        { name: 'قسم الاقتصاد المنزلي', nameEn: 'Home Economics Department' },
      ]},
      { name: 'كلية الحاسبات والمعلومات', nameEn: 'Faculty of Computers and Information', specializations: [
        { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
        { name: 'قسم نظم المعلومات', nameEn: 'Information Systems Department' },
        { name: 'قسم الذكاء الاصطناعي', nameEn: 'Artificial Intelligence Department' },
      ]},
    ],
  },
  {
    id: 'ain-shams-uni',
    name: 'جامعة عين شمس',
    nameEn: 'Ain Shams University',
    country: 'مصر',
    city: 'القاهرة',
    type: 'حكومية',
    website: 'asu.edu.eg',
    ranking: 3,
    faculties: [
      { name: 'كلية العلوم', nameEn: 'Faculty of Science', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
        { name: 'قسم الجيولوجيا', nameEn: 'Geology Department' },
        { name: 'قسم علم الحشرات', nameEn: 'Entomology Department' },
        { name: 'قسم النبات', nameEn: 'Botany Department' },
        { name: 'قسم الحيوان', nameEn: 'Zoology Department' },
      ]},
      { name: 'كلية الهندسة', nameEn: 'Faculty of Engineering', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة المعمارية', nameEn: 'Architecture Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
        { name: 'قسم هندسة الحاسب الآلي', nameEn: 'Computer Engineering Department' },
        { name: 'قسم هندسة الطاقة', nameEn: 'Power Engineering Department' },
        { name: 'قسم الهندسة الإنشائية', nameEn: 'Structural Engineering Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'Faculty of Medicine', specializations: [
        { name: 'قسم الجراحة العامة', nameEn: 'General Surgery Department' },
        { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine Department' },
        { name: 'قسم طب الأطفال', nameEn: 'Pediatrics Department' },
        { name: 'قسم النساء والتوليد', nameEn: 'Obstetrics and Gynecology Department' },
        { name: 'قسم الأمراض العصبية', nameEn: 'Neurology Department' },
        { name: 'قسم الطب النفسي', nameEn: 'Psychiatry Department' },
      ]},
      { name: 'كلية الصيدلة', nameEn: 'Faculty of Pharmacy', specializations: [
        { name: 'قسم الصيدلانيات', nameEn: 'Pharmaceutics Department' },
        { name: 'قسم العقاقير', nameEn: 'Pharmacognosy Department' },
        { name: 'قسم الكيمياء الصيدلية', nameEn: 'Pharmaceutical Chemistry Department' },
        { name: 'قسم الصيدلة السريرية', nameEn: 'Clinical Pharmacy Department' },
      ]},
      { name: 'كلية طب الأسنان', nameEn: 'Faculty of Dentistry', specializations: [
        { name: 'قسم جراحة الفم', nameEn: 'Oral Surgery Department' },
        { name: 'قسم التقويم', nameEn: 'Orthodontics Department' },
        { name: 'قسم التعويضات السنية', nameEn: 'Prosthodontics Department' },
      ]},
      { name: 'كلية الطب البيطري', nameEn: 'Faculty of Veterinary Medicine', specializations: [
        { name: 'قسم التشريح', nameEn: 'Anatomy Department' },
        { name: 'قسم الأمراض', nameEn: 'Pathology Department' },
        { name: 'قسم الجراحة', nameEn: 'Surgery Department' },
      ]},
      { name: 'كلية الزراعة', nameEn: 'Faculty of Agriculture', specializations: [
        { name: 'قسم المحاصيل', nameEn: 'Agronomy Department' },
        { name: 'قسم البساتين', nameEn: 'Horticulture Department' },
        { name: 'قسم الاقتصاد الزراعي', nameEn: 'Agricultural Economics Department' },
        { name: 'قسم الإنتاج الحيواني', nameEn: 'Animal Production Department' },
      ]},
      { name: 'كلية التربية', nameEn: 'Faculty of Education', specializations: [
        { name: 'قسم المناهج وطرق التدريس', nameEn: 'Curriculum and Instruction Department' },
        { name: 'قسم علم النفس التربوي', nameEn: 'Educational Psychology Department' },
        { name: 'قسم التربية الخاصة', nameEn: 'Special Education Department' },
      ]},
      { name: 'كلية الآداب', nameEn: 'Faculty of Arts', specializations: [
        { name: 'قسم اللغة العربية', nameEn: 'Arabic Language Department' },
        { name: 'قسم اللغة الإنجليزية', nameEn: 'English Language Department' },
        { name: 'قسم التاريخ', nameEn: 'History Department' },
        { name: 'قسم الجغرافيا', nameEn: 'Geography Department' },
        { name: 'قسم علم الاجتماع', nameEn: 'Sociology Department' },
      ]},
      { name: 'كلية الحقوق', nameEn: 'Faculty of Law', specializations: [
        { name: 'قسم القانون المدني', nameEn: 'Civil Law Department' },
        { name: 'قسم القانون الجنائي', nameEn: 'Criminal Law Department' },
        { name: 'قسم القانون العام', nameEn: 'Public Law Department' },
      ]},
      { name: 'كلية التجارة', nameEn: 'Faculty of Commerce', specializations: [
        { name: 'قسم المحاسبة', nameEn: 'Accounting Department' },
        { name: 'قسم إدارة الأعمال', nameEn: 'Business Administration Department' },
        { name: 'قسم الاقتصاد', nameEn: 'Economics Department' },
      ]},
      { name: 'كلية البنات', nameEn: 'Faculty of Women', specializations: [
        { name: 'قسم العلوم', nameEn: 'Science Department' },
        { name: 'قسم الآداب', nameEn: 'Arts Department' },
        { name: 'قسم التربية', nameEn: 'Education Department' },
      ]},
      { name: 'كلية التمريض', nameEn: 'Faculty of Nursing', specializations: [
        { name: 'قسم التمريض الباطني الجراحي', nameEn: 'Medical-Surgical Nursing Department' },
      ]},
      { name: 'كلية التربية الرياضية', nameEn: 'Faculty of Physical Education', specializations: [
        { name: 'قسم التدريب الرياضي', nameEn: 'Sports Training Department' },
      ]},
      { name: 'كلية الآثار', nameEn: 'Faculty of Archaeology', specializations: [
        { name: 'قسم الآثار المصرية', nameEn: 'Egyptian Archaeology Department' },
        { name: 'قسم الآثار الإسلامية', nameEn: 'Islamic Archaeology Department' },
      ]},
      { name: 'كلية الحاسبات والمعلومات', nameEn: 'Faculty of Computers and Information', specializations: [
        { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
        { name: 'قسم نظم المعلومات', nameEn: 'Information Systems Department' },
      ]},
      { name: 'كلية الإعلام', nameEn: 'Faculty of Mass Communication', specializations: [
        { name: 'قسم الصحافة', nameEn: 'Journalism Department' },
        { name: 'قسم الإذاعة والتلفزيون', nameEn: 'Radio and Television Department' },
      ]},
      { name: 'كلية التربية النوعية', nameEn: 'Faculty of Specific Education', specializations: [
        { name: 'قسم التربية الموسيقية', nameEn: 'Music Education Department' },
        { name: 'قسم التربية الفنية', nameEn: 'Art Education Department' },
      ]},
      { name: 'كلية التربية للطفولة المبكرة', nameEn: 'Faculty of Early Childhood Education', specializations: [
        { name: 'قسم رياض الأطفال', nameEn: 'Kindergarten Department' },
        { name: 'قسم الطفولة المبكرة', nameEn: 'Early Childhood Department' },
      ]},
    ],
  },
  {
    id: 'mansoura-uni',
    name: 'جامعة المنصورة',
    nameEn: 'Mansoura University',
    country: 'مصر',
    city: 'المنصورة',
    type: 'حكومية',
    website: 'mans.edu.eg',
    ranking: 4,
    faculties: [
      { name: 'كلية العلوم', nameEn: 'Faculty of Science', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
        { name: 'قسم الجيولوجيا', nameEn: 'Geology Department' },
        { name: 'قسم النبات', nameEn: 'Botany Department' },
        { name: 'قسم الحيوان', nameEn: 'Zoology Department' },
      ]},
      { name: 'كلية الهندسة', nameEn: 'Faculty of Engineering', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
        { name: 'قسم الهندسة المعمارية', nameEn: 'Architecture Department' },
        { name: 'قسم هندسة الحاسب الآلي', nameEn: 'Computer Engineering Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'Faculty of Medicine', specializations: [
        { name: 'قسم الجراحة العامة', nameEn: 'General Surgery Department' },
        { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine Department' },
        { name: 'قسم طب الأطفال', nameEn: 'Pediatrics Department' },
        { name: 'قسم النساء والتوليد', nameEn: 'Obstetrics and Gynecology Department' },
        { name: 'قسم جراحة المسالك البولية', nameEn: 'Urology Department' },
      ]},
      { name: 'كلية الصيدلة', nameEn: 'Faculty of Pharmacy', specializations: [
        { name: 'قسم الصيدلانيات', nameEn: 'Pharmaceutics Department' },
        { name: 'قسم الكيمياء الصيدلية', nameEn: 'Pharmaceutical Chemistry Department' },
      ]},
      { name: 'كلية طب الأسنان', nameEn: 'Faculty of Dentistry', specializations: [
        { name: 'قسم جراحة الفم', nameEn: 'Oral Surgery Department' },
        { name: 'قسم التقويم', nameEn: 'Orthodontics Department' },
      ]},
      { name: 'كلية الطب البيطري', nameEn: 'Faculty of Veterinary Medicine', specializations: [
        { name: 'قسم التشريح', nameEn: 'Anatomy Department' },
        { name: 'قسم الأمراض', nameEn: 'Pathology Department' },
      ]},
      { name: 'كلية الزراعة', nameEn: 'Faculty of Agriculture', specializations: [
        { name: 'قسم المحاصيل', nameEn: 'Agronomy Department' },
        { name: 'قسم البساتين', nameEn: 'Horticulture Department' },
        { name: 'قسم الإنتاج الحيواني', nameEn: 'Animal Production Department' },
      ]},
      { name: 'كلية التربية', nameEn: 'Faculty of Education', specializations: [
        { name: 'قسم المناهج وطرق التدريس', nameEn: 'Curriculum and Instruction Department' },
        { name: 'قسم علم النفس التربوي', nameEn: 'Educational Psychology Department' },
      ]},
      { name: 'كلية الآداب', nameEn: 'Faculty of Arts', specializations: [
        { name: 'قسم اللغة العربية', nameEn: 'Arabic Language Department' },
        { name: 'قسم اللغة الإنجليزية', nameEn: 'English Language Department' },
        { name: 'قسم التاريخ', nameEn: 'History Department' },
      ]},
      { name: 'كلية الحقوق', nameEn: 'Faculty of Law', specializations: [
        { name: 'قسم القانون المدني', nameEn: 'Civil Law Department' },
        { name: 'قسم القانون الجنائي', nameEn: 'Criminal Law Department' },
      ]},
      { name: 'كلية التجارة', nameEn: 'Faculty of Commerce', specializations: [
        { name: 'قسم المحاسبة', nameEn: 'Accounting Department' },
        { name: 'قسم إدارة الأعمال', nameEn: 'Business Administration Department' },
      ]},
      { name: 'كلية الحاسبات والمعلومات', nameEn: 'Faculty of Computers and Information', specializations: [
        { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
        { name: 'قسم نظم المعلومات', nameEn: 'Information Systems Department' },
      ]},
      { name: 'كلية التمريض', nameEn: 'Faculty of Nursing', specializations: [
        { name: 'قسم التمريض الباطني الجراحي', nameEn: 'Medical-Surgical Nursing Department' },
      ]},
      { name: 'كلية التربية الرياضية', nameEn: 'Faculty of Physical Education', specializations: [
        { name: 'قسم التدريب الرياضي', nameEn: 'Sports Training Department' },
      ]},
    ],
  },
  {
    id: 'assiut-uni',
    name: 'جامعة أسيوط',
    nameEn: 'Assiut University',
    country: 'مصر',
    city: 'أسيوط',
    type: 'حكومية',
    website: 'aun.edu.eg',
    ranking: 5,
    faculties: [
      { name: 'كلية العلوم', nameEn: 'Faculty of Science', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
        { name: 'قسم الجيولوجيا', nameEn: 'Geology Department' },
      ]},
      { name: 'كلية الهندسة', nameEn: 'Faculty of Engineering', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
        { name: 'قسم الهندسة المعمارية', nameEn: 'Architecture Department' },
        { name: 'قسم الهندسة الكيميائية', nameEn: 'Chemical Engineering Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'Faculty of Medicine', specializations: [
        { name: 'قسم الجراحة العامة', nameEn: 'General Surgery Department' },
        { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine Department' },
        { name: 'قسم طب الأطفال', nameEn: 'Pediatrics Department' },
      ]},
      { name: 'كلية الصيدلة', nameEn: 'Faculty of Pharmacy', specializations: [
        { name: 'قسم الصيدلانيات', nameEn: 'Pharmaceutics Department' },
        { name: 'قسم الكيمياء الصيدلية', nameEn: 'Pharmaceutical Chemistry Department' },
      ]},
      { name: 'كلية الطب البيطري', nameEn: 'Faculty of Veterinary Medicine', specializations: [
        { name: 'قسم التشريح', nameEn: 'Anatomy Department' },
        { name: 'قسم الأمراض', nameEn: 'Pathology Department' },
      ]},
      { name: 'كلية الزراعة', nameEn: 'Faculty of Agriculture', specializations: [
        { name: 'قسم المحاصيل', nameEn: 'Agronomy Department' },
        { name: 'قسم البساتين', nameEn: 'Horticulture Department' },
      ]},
      { name: 'كلية التربية', nameEn: 'Faculty of Education', specializations: [
        { name: 'قسم المناهج وطرق التدريس', nameEn: 'Curriculum and Instruction Department' },
      ]},
      { name: 'كلية الآداب', nameEn: 'Faculty of Arts', specializations: [
        { name: 'قسم اللغة العربية', nameEn: 'Arabic Language Department' },
        { name: 'قسم التاريخ', nameEn: 'History Department' },
      ]},
      { name: 'كلية الحقوق', nameEn: 'Faculty of Law', specializations: [
        { name: 'قسم القانون المدني', nameEn: 'Civil Law Department' },
      ]},
      { name: 'كلية التجارة', nameEn: 'Faculty of Commerce', specializations: [
        { name: 'قسم المحاسبة', nameEn: 'Accounting Department' },
      ]},
      { name: 'كلية التربية الرياضية', nameEn: 'Faculty of Physical Education', specializations: [
        { name: 'قسم التدريب الرياضي', nameEn: 'Sports Training Department' },
      ]},
    ],
  },
];

// بقية جامعات مصر الحكومية
const otherEgyptianGovernmentUniversities: University[] = [
  { id: 'tanta-uni', name: 'جامعة طنطا', nameEn: 'Tanta University', country: 'مصر', city: 'طنطا', type: 'حكومية', website: 'tu.edu.eg', ranking: 6, faculties: [] },
  { id: 'zagazig-uni', name: 'جامعة الزقازيق', nameEn: 'Zagazig University', country: 'مصر', city: 'الزقازيق', type: 'حكومية', website: 'zu.edu.eg', ranking: 7, faculties: [] },
  { id: 'helwan-uni', name: 'جامعة حلوان', nameEn: 'Helwan University', country: 'مصر', city: 'القاهرة', type: 'حكومية', website: 'helwan.edu.eg', ranking: 8, faculties: [] },
  { id: 'minia-uni', name: 'جامعة المنيا', nameEn: 'Minia University', country: 'مصر', city: 'المنيا', type: 'حكومية', website: 'mu.edu.eg', ranking: 9, faculties: [] },
  { id: 'menofia-uni', name: 'جامعة المنوفية', nameEn: 'Menoufia University', country: 'مصر', city: 'شبين الكوم', type: 'حكومية', website: 'menofia.edu.eg', ranking: 10, faculties: [] },
  { id: 'suez-canal-uni', name: 'جامعة قناة السويس', nameEn: 'Suez Canal University', country: 'مصر', city: 'الإسماعيلية', type: 'حكومية', website: 'scuegypt.edu.eg', ranking: 11, faculties: [] },
  { id: 'south-valley-uni', name: 'جامعة جنوب الوادي', nameEn: 'South Valley University', country: 'مصر', city: 'قنا', type: 'حكومية', website: 'svu.edu.eg', ranking: 12, faculties: [] },
  { id: 'benha-uni', name: 'جامعة بنها', nameEn: 'Benha University', country: 'مصر', city: 'بنها', type: 'حكومية', website: 'bu.edu.eg', ranking: 13, faculties: [] },
  { id: 'kafr-elsheikh-uni', name: 'جامعة كفر الشيخ', nameEn: 'Kafrelsheikh University', country: 'مصر', city: 'كفر الشيخ', type: 'حكومية', website: 'kfs.edu.eg', ranking: 14, faculties: [] },
  { id: 'beni-suef-uni', name: 'جامعة بني سويف', nameEn: 'Beni-Suef University', country: 'مصر', city: 'بني سويف', type: 'حكومية', website: 'bu.edu.eg', ranking: 15, faculties: [] },
  { id: 'fayoum-uni', name: 'جامعة الفيوم', nameEn: 'Fayoum University', country: 'مصر', city: 'الفيوم', type: 'حكومية', website: 'fayoum.edu.eg', ranking: 16, faculties: [] },
  { id: 'sohag-uni', name: 'جامعة سوهاج', nameEn: 'Sohag University', country: 'مصر', city: 'سوهاج', type: 'حكومية', website: 'sohag.edu.eg', ranking: 17, faculties: [] },
  { id: 'suez-uni', name: 'جامعة السويس', nameEn: 'Suez University', country: 'مصر', city: 'السويس', type: 'حكومية', website: 'suezuniv.edu.eg', ranking: 18, faculties: [] },
  { id: 'damietta-uni', name: 'جامعة دمياط', nameEn: 'Damietta University', country: 'مصر', city: 'دمياط', type: 'حكومية', website: 'du.edu.eg', ranking: 19, faculties: [] },
  { id: 'aswan-uni', name: 'جامعة أسوان', nameEn: 'Aswan University', country: 'مصر', city: 'أسوان', type: 'حكومية', website: 'aswan.edu.eg', ranking: 20, faculties: [] },
  { id: 'port-said-uni', name: 'جامعة بورسعيد', nameEn: 'Port Said University', country: 'مصر', city: 'بورسعيد', type: 'حكومية', website: 'pu.edu.eg', ranking: 21, faculties: [] },
  { id: 'matrouh-uni', name: 'جامعة مطروح', nameEn: 'Matrouh University', country: 'مصر', city: 'مرسى مطروح', type: 'حكومية', website: 'mu.edu.eg', ranking: 22, faculties: [] },
  { id: 'new-valley-uni', name: 'جامعة الوادي الجديد', nameEn: 'New Valley University', country: 'مصر', city: 'الخارجة', type: 'حكومية', website: 'nvu.edu.eg', ranking: 23, faculties: [] },
  { id: 'hurghada-uni', name: 'جامعة البحر الأحمر', nameEn: 'Red Sea University', country: 'مصر', city: 'الغردقة', type: 'حكومية', website: 'rsu.edu.eg', ranking: 24, faculties: [] },
  { id: 'luxor-uni', name: 'جامعة الأقصر', nameEn: 'Luxor University', country: 'مصر', city: 'الأقصر', type: 'حكومية', website: 'luxor.edu.eg', ranking: 25, faculties: [] },
  { id: 'ain-shams-engineering', name: 'جامعة عين شمس - فرع الوادي الجديد', nameEn: 'Ain Shams University - New Valley Branch', country: 'مصر', city: 'الوادي الجديد', type: 'حكومية', website: 'asu.edu.eg', ranking: 26, faculties: [] },
  { id: 'alexandria-matrouh', name: 'جامعة الإسكندرية - فرع مطروح', nameEn: 'Alexandria University - Matrouh Branch', country: 'مصر', city: 'مطروح', type: 'حكومية', website: 'alexu.edu.eg', ranking: 27, faculties: [] },
];

// الجامعات المصرية الخاصة
export const egyptianPrivateUniversities: University[] = [
  {
    id: 'auc',
    name: 'الجامعة الأمريكية بالقاهرة',
    nameEn: 'American University in Cairo',
    country: 'مصر',
    city: 'القاهرة',
    type: 'خاصة',
    website: 'auc.edu.eg',
    ranking: 1,
    faculties: [
      { name: 'كلية الآداب والعلوم الإنسانية', nameEn: 'School of Humanities and Social Sciences', specializations: [
        { name: 'قسم اللغة الإنجليزية والأدب المقارن', nameEn: 'Department of English and Comparative Literature' },
        { name: 'قسم التاريخ', nameEn: 'Department of History' },
        { name: 'قسم الفلسفة', nameEn: 'Department of Philosophy' },
        { name: 'قسم علم الاجتماع', nameEn: 'Department of Sociology' },
        { name: 'قسم الأنثروبولوجيا', nameEn: 'Department of Anthropology' },
      ]},
      { name: 'كلية إدارة الأعمال', nameEn: 'School of Business', specializations: [
        { name: 'قسم المحاسبة', nameEn: 'Department of Accounting' },
        { name: 'قسم الإدارة', nameEn: 'Department of Management' },
        { name: 'قسم الاقتصاد', nameEn: 'Department of Economics' },
        { name: 'قسم التمويل', nameEn: 'Department of Finance' },
      ]},
      { name: 'كلية العلوم والهندسة', nameEn: 'School of Sciences and Engineering', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Department of Civil Engineering' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Department of Mechanical Engineering' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Department of Electrical Engineering' },
        { name: 'قسم علوم الحاسب', nameEn: 'Department of Computer Science' },
        { name: 'قسم الكيمياء', nameEn: 'Department of Chemistry' },
        { name: 'قسم الفيزياء', nameEn: 'Department of Physics' },
        { name: 'قسم علم الأحياء', nameEn: 'Department of Biology' },
      ]},
      { name: 'كلية الإعلام الجماهيري', nameEn: 'School of Global Affairs and Public Policy', specializations: [
        { name: 'قسم الإعلام', nameEn: 'Department of Journalism and Mass Communication' },
        { name: 'قسم العلاقات العامة', nameEn: 'Department of Public Relations' },
      ]},
    ],
  },
  {
    id: 'guc',
    name: 'الجامعة الألمانية بالقاهرة',
    nameEn: 'German University in Cairo',
    country: 'مصر',
    city: 'القاهرة',
    type: 'خاصة',
    website: 'guc.edu.eg',
    ranking: 2,
    faculties: [
      { name: 'كلية الهندسة', nameEn: 'Faculty of Engineering', specializations: [
        { name: 'قسم هندسة الحاسب', nameEn: 'Computer Engineering Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة المعمارية', nameEn: 'Architecture Department' },
      ]},
      { name: 'كلية الصيدلة', nameEn: 'Faculty of Pharmacy', specializations: [
        { name: 'قسم الصيدلانيات', nameEn: 'Pharmaceutics Department' },
        { name: 'قسم الكيمياء الصيدلية', nameEn: 'Pharmaceutical Chemistry Department' },
      ]},
      { name: 'كلية إدارة الأعمال', nameEn: 'Faculty of Management Technology', specializations: [
        { name: 'قسم إدارة الأعمال', nameEn: 'Business Administration Department' },
        { name: 'قسم الاقتصاد', nameEn: 'Economics Department' },
      ]},
    ],
  },
  {
    id: 'bue',
    name: 'الجامعة البريطانية في مصر',
    nameEn: 'British University in Egypt',
    country: 'مصر',
    city: 'القاهرة',
    type: 'خاصة',
    website: 'bue.edu.eg',
    ranking: 3,
    faculties: [
      { name: 'كلية الهندسة', nameEn: 'Faculty of Engineering', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
      ]},
      { name: 'كلية إدارة الأعمال', nameEn: 'Faculty of Business Administration', specializations: [
        { name: 'قسم المحاسبة', nameEn: 'Accounting Department' },
        { name: 'قسم إدارة الأعمال', nameEn: 'Business Administration Department' },
      ]},
    ],
  },
  { id: 'miu', name: 'جامعة مصر للعلوم والتكنولوجيا', nameEn: 'Misr University for Science and Technology', country: 'مصر', city: 'القاهرة', type: 'خاصة', website: 'must.edu.eg', ranking: 4, faculties: [] },
  { id: 'msa', name: 'جامعة العلوم الحديثة والآداب', nameEn: 'Modern Sciences and Arts University', country: 'مصر', city: 'القاهرة', type: 'خاصة', website: 'msa.edu.eg', ranking: 5, faculties: [] },
  { id: 'future-uni', name: 'جامعة المستقبل', nameEn: 'Future University in Egypt', country: 'مصر', city: 'القاهرة', type: 'خاصة', website: 'fue.edu.eg', ranking: 6, faculties: [] },
  { id: 'niu', name: 'جامعة النيل الدولية', nameEn: 'Nile University', country: 'مصر', city: 'القاهرة', type: 'خاصة', website: 'nu.edu.eg', ranking: 7, faculties: [] },
  { id: 'aast', name: 'الأكاديمية العربية للعلوم والتكنولوجيا والنقل البحري', nameEn: 'Arab Academy for Science and Technology', country: 'مصر', city: 'الإسكندرية', type: 'خاصة', website: 'aast.edu', ranking: 8, faculties: [] },
  { id: 'pua', name: 'جامعة فاروس بالإسكندرية', nameEn: 'Pharos University in Alexandria', country: 'مصر', city: 'الإسكندرية', type: 'خاصة', website: 'pua.edu.eg', ranking: 9, faculties: [] },
  { id: 'eu', name: 'جامعة مصر الدولية', nameEn: 'Egyptian International University', country: 'مصر', city: 'القاهرة', type: 'خاصة', website: 'eui.edu.eg', ranking: 10, faculties: [] },
];

// المعاهد التقنية المصرية
export const egyptianTechnicalInstitutes: University[] = [
  {
    id: 'iti',
    name: 'معهد تكنولوجيا المعلومات',
    nameEn: 'Information Technology Institute (ITI)',
    country: 'مصر',
    city: 'القاهرة',
    type: 'معهد',
    website: 'iti.gov.eg',
    faculties: [
      { name: 'قسم تطوير البرمجيات', nameEn: 'Software Development Department', specializations: [
        { name: 'تطوير تطبيقات الويب', nameEn: 'Web Application Development' },
        { name: 'تطوير تطبيقات الموبايل', nameEn: 'Mobile Application Development' },
        { name: 'تطوير البرمجيات المؤسسية', nameEn: 'Enterprise Software Development' },
      ]},
      { name: 'قسم الذكاء الاصطناعي', nameEn: 'Artificial Intelligence Department', specializations: [
        { name: 'تعلم الآلة', nameEn: 'Machine Learning' },
        { name: 'التعلم العميق', nameEn: 'Deep Learning' },
        { name: 'معالجة اللغات الطبيعية', nameEn: 'Natural Language Processing' },
      ]},
      { name: 'قسم علوم البيانات', nameEn: 'Data Science Department', specializations: [
        { name: 'تحليل البيانات', nameEn: 'Data Analytics' },
        { name: 'التنقيب عن البيانات', nameEn: 'Data Mining' },
        { name: 'التصور البياني للبيانات', nameEn: 'Data Visualization' },
      ]},
      { name: 'قسم الشبكات والأمن', nameEn: 'Networks and Security Department', specializations: [
        { name: 'أمن المعلومات', nameEn: 'Information Security' },
        { name: 'الأمن السيبراني', nameEn: 'Cybersecurity' },
        { name: 'إدارة الشبكات', nameEn: 'Network Management' },
      ]},
    ],
  },
  {
    id: 'nti',
    name: 'المعهد القومي للاتصالات',
    nameEn: 'National Telecommunication Institute (NTI)',
    country: 'مصر',
    city: 'القاهرة',
    type: 'معهد',
    website: 'nti.sci.eg',
    faculties: [
      { name: 'قسم هندسة الاتصالات', nameEn: 'Telecommunication Engineering Department', specializations: [
        { name: 'شبكات الجيل الخامس', nameEn: '5G Networks' },
        { name: 'شبكات الألياف الضوئية', nameEn: 'Fiber Optic Networks' },
        { name: 'الاتصالات الساتلية', nameEn: 'Satellite Communications' },
      ]},
    ],
  },
  {
    id: 'eit',
    name: 'معهد الإلكترونيات',
    nameEn: 'Electronics Research Institute',
    country: 'مصر',
    city: 'القاهرة',
    type: 'معهد',
    website: 'eri.sci.eg',
    faculties: [
      { name: 'قسم الإلكترونيات الدقيقة', nameEn: 'Microelectronics Department', specializations: [
        { name: 'تصميم الدوائر المتكاملة', nameEn: 'Integrated Circuit Design' },
        { name: 'أنظمة النانو', nameEn: 'Nanosystems' },
      ]},
    ],
  },
  { id: 'iri', name: 'معهد البحوث الإنشائية', nameEn: 'Construction Research Institute', country: 'مصر', city: 'القاهرة', type: 'معهد', website: 'hbrc.gov.eg', faculties: [] },
  { id: 'nriag', name: 'المعهد القومي للفلك والجيوفيزياء', nameEn: 'National Research Institute of Astronomy and Geophysics', country: 'مصر', city: 'حلوان', type: 'معهد', website: 'nriag.sci.eg', faculties: [] },
  { id: 'nip', name: 'المعهد القومي للبصريات', nameEn: 'National Institute of Optics', country: 'مصر', city: 'القاهرة', type: 'معهد', website: 'nio.sci.eg', faculties: [] },
  { id: 'ni', name: 'معهد النيل', nameEn: 'Nile Research Institute', country: 'مصر', city: 'القاهرة', type: 'معهد', website: 'nile-institute.edu.eg', faculties: [] },
];

// المراكز البحثية المصرية
export const egyptianResearchCenters: University[] = [
  {
    id: 'nrc',
    name: 'المركز القومي للبحوث',
    nameEn: 'National Research Centre (NRC)',
    country: 'مصر',
    city: 'القاهرة',
    type: 'مركز بحثي',
    website: 'nrc.sci.eg',
    faculties: [
      { name: 'قسم العلوم الطبية', nameEn: 'Medical Sciences Division', specializations: [
        { name: 'الكيمياء الحيوية الطبية', nameEn: 'Medical Biochemistry' },
        { name: 'علم الوراثة الطبية', nameEn: 'Medical Genetics' },
        { name: 'علم المناعة', nameEn: 'Immunology' },
        { name: 'علم الأورام', nameEn: 'Oncology' },
      ]},
      { name: 'قسم العلوم البيئية', nameEn: 'Environmental Sciences Division', specializations: [
        { name: 'علم البيئة', nameEn: 'Ecology' },
        { name: 'تلوث البيئة', nameEn: 'Environmental Pollution' },
        { name: 'إدارة الموارد البيئية', nameEn: 'Environmental Resources Management' },
      ]},
      { name: 'قسم العلوم الصناعية', nameEn: 'Industrial Sciences Division', specializations: [
        { name: 'تكنولوجيا النانو', nameEn: 'Nanotechnology' },
        { name: 'علوم المواد', nameEn: 'Materials Science' },
        { name: 'الهندسة الكيميائية', nameEn: 'Chemical Engineering' },
      ]},
    ],
  },
  {
    id: 'cast',
    name: 'مركز بحوث وتطوير الفلزات',
    nameEn: 'Central Metallurgical Research and Development Institute',
    country: 'مصر',
    city: 'القاهرة',
    type: 'مركز بحثي',
    website: 'cmrdi.sci.eg',
    faculties: [
      { name: 'قسم التعدين', nameEn: 'Mining Department', specializations: [
        { name: 'استخلاص المعادن', nameEn: 'Mineral Extraction' },
        { name: 'تكنولوجيا التعدين', nameEn: 'Mining Technology' },
      ]},
    ],
  },
  {
    id: 'wadie',
    name: 'مركز بحوث الصحراء',
    nameEn: 'Desert Research Center',
    country: 'مصر',
    city: 'القاهرة',
    type: 'مركز بحثي',
    website: 'drc.gov.eg',
    faculties: [
      { name: 'قسم تنمية الموارد الطبيعية', nameEn: 'Natural Resources Development Department', specializations: [
        { name: 'إدارة المياه', nameEn: 'Water Management' },
        { name: 'الزراعة في الأراضي القاحلة', nameEn: 'Arid Land Agriculture' },
      ]},
    ],
  },
  {
    id: 'arc',
    name: 'مركز البحوث الزراعية',
    nameEn: 'Agricultural Research Center',
    country: 'مصر',
    city: 'الجيزة',
    type: 'مركز بحثي',
    website: 'arc.sci.eg',
    faculties: [
      { name: 'معهد بحوث المحاصيل', nameEn: 'Field Crops Research Institute', specializations: [
        { name: 'بحوث القمح', nameEn: 'Wheat Research' },
        { name: 'بحوث الأرز', nameEn: 'Rice Research' },
        { name: 'بحوث الذرة', nameEn: 'Maize Research' },
      ]},
      { name: 'معهد بحوث البساتين', nameEn: 'Horticulture Research Institute', specializations: [
        { name: 'بحوث الفاكهة', nameEn: 'Fruit Research' },
        { name: 'بحوث الخضر', nameEn: 'Vegetable Research' },
      ]},
    ],
  },
  { id: 'scri', name: 'المركز القومي لبحوث الأسما', nameEn: 'National Center for Fisheries Research', country: 'مصر', city: 'القاهرة', type: 'مركز بحثي', website: 'nfri.sci.eg', faculties: [] },
  { id: 'nahdas', name: 'مركز بحوث الطاقة', nameEn: 'Energy Research Center', country: 'مصر', city: 'القاهرة', type: 'مركز بحثي', website: 'erc.sci.eg', faculties: [] },
  { id: 'mrc', name: 'المركز الطبي للبحوث', nameEn: 'Medical Research Center', country: 'مصر', city: 'القاهرة', type: 'مركز بحثي', website: 'mrc.edu.eg', faculties: [] },
];

// ==================== الجامعات العربية ====================

// جامعات المملكة العربية السعودية
export const saudiUniversities: University[] = [
  {
    id: 'ksu',
    name: 'جامعة الملك سعود',
    nameEn: 'King Saud University',
    country: 'السعودية',
    city: 'الرياض',
    type: 'حكومية',
    website: 'ksu.edu.sa',
    ranking: 1,
    faculties: [
      { name: 'كلية العلوم', nameEn: 'College of Science', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
        { name: 'قسم الإحصاء', nameEn: 'Statistics Department' },
      ]},
      { name: 'كلية الهندسة', nameEn: 'College of Engineering', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
        { name: 'قسم الهندسة الكيميائية', nameEn: 'Chemical Engineering Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'College of Medicine', specializations: [
        { name: 'قسم الجراحة', nameEn: 'Surgery Department' },
        { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine Department' },
        { name: 'قسم طب الأطفال', nameEn: 'Pediatrics Department' },
      ]},
      { name: 'كلية الحاسب والمعلومات', nameEn: 'College of Computer and Information Sciences', specializations: [
        { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
        { name: 'قسم نظم المعلومات', nameEn: 'Information Systems Department' },
        { name: 'قسم الذكاء الاصطناعي', nameEn: 'Artificial Intelligence Department' },
      ]},
    ],
  },
  {
    id: 'kaust',
    name: 'جامعة الملك عبدالله للعلوم والتقنية',
    nameEn: 'King Abdullah University of Science and Technology',
    country: 'السعودية',
    city: 'ثول',
    type: 'خاصة',
    website: 'kaust.edu.sa',
    ranking: 2,
    faculties: [
      { name: 'قسم العلوم البيولوجية', nameEn: 'Biological Sciences Division', specializations: [
        { name: 'علم الأحياء الجزيئي', nameEn: 'Molecular Biology' },
        { name: 'العلوم البحرية', nameEn: 'Marine Sciences' },
        { name: 'علم الوراثة', nameEn: 'Genetics' },
      ]},
      { name: 'قسم العلوم الفيزيائية', nameEn: 'Physical Sciences Division', specializations: [
        { name: 'الكيمياء', nameEn: 'Chemistry' },
        { name: 'الفيزياء', nameEn: 'Physics' },
        { name: 'علوم المواد', nameEn: 'Materials Science' },
      ]},
      { name: 'قسم الهندسة', nameEn: 'Engineering Division', specializations: [
        { name: 'هندسة الحاسب', nameEn: 'Computer Engineering' },
        { name: 'الهندسة الكهربائية', nameEn: 'Electrical Engineering' },
        { name: 'هندسة المواد', nameEn: 'Materials Engineering' },
      ]},
    ],
  },
  { id: 'kau', name: 'جامعة الملك عبدالعزيز', nameEn: 'King Abdulaziz University', country: 'السعودية', city: 'جدة', type: 'حكومية', website: 'kau.edu.sa', ranking: 3, faculties: [] },
  { id: 'kfupm', name: 'جامعة الملك فهد للبترول والمعادن', nameEn: 'King Fahd University of Petroleum and Minerals', country: 'السعودية', city: 'الظهران', type: 'حكومية', website: 'kfupm.edu.sa', ranking: 4, faculties: [] },
  { id: 'psu', name: 'جامعة الأمير سلطان', nameEn: 'Prince Sultan University', country: 'السعودية', city: 'الرياض', type: 'خاصة', website: 'psu.edu.sa', ranking: 5, faculties: [] },
  { id: 'iu', name: 'الجامعة الإسلامية', nameEn: 'Islamic University of Madinah', country: 'السعودية', city: 'المدينة المنورة', type: 'حكومية', website: 'iu.edu.sa', ranking: 6, faculties: [] },
  { id: 'uqu', name: 'جامعة أم القرى', nameEn: 'Umm Al-Qura University', country: 'السعودية', city: 'مكة المكرمة', type: 'حكومية', website: 'uqu.edu.sa', ranking: 7, faculties: [] },
  { id: 'imam', name: 'جامعة الإمام محمد بن سعود', nameEn: 'Imam Mohammad Ibn Saud Islamic University', country: 'السعودية', city: 'الرياض', type: 'حكومية', website: 'imamu.edu.sa', ranking: 8, faculties: [] },
  { id: 'pnu', name: 'جامعة الأميرة نورة', nameEn: 'Princess Nourah University', country: 'السعودية', city: 'الرياض', type: 'حكومية', website: 'pnu.edu.sa', ranking: 9, faculties: [] },
  { id: 'alfaisal', name: 'جامعة الفيصل', nameEn: 'Alfaisal University', country: 'السعودية', city: 'الرياض', type: 'خاصة', website: 'alfaisal.edu', ranking: 10, faculties: [] },
];

// جامعات الإمارات العربية المتحدة
export const uaeUniversities: University[] = [
  {
    id: 'uae-uni',
    name: 'جامعة الإمارات العربية المتحدة',
    nameEn: 'United Arab Emirates University',
    country: 'الإمارات',
    city: 'العين',
    type: 'حكومية',
    website: 'uaeu.ac.ae',
    ranking: 1,
    faculties: [
      { name: 'كلية العلوم', nameEn: 'College of Science', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الأحياء', nameEn: 'Biology Department' },
      ]},
      { name: 'كلية الهندسة', nameEn: 'College of Engineering', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
      ]},
      { name: 'كلية الطب والعلوم الصحية', nameEn: 'College of Medicine and Health Sciences', specializations: [
        { name: 'قسم الجراحة', nameEn: 'Surgery Department' },
        { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine Department' },
      ]},
    ],
  },
  {
    id: 'khalifa',
    name: 'جامعة خليفة للعلوم والتكنولوجيا',
    nameEn: 'Khalifa University of Science and Technology',
    country: 'الإمارات',
    city: 'أبوظبي',
    type: 'حكومية',
    website: 'ku.ac.ae',
    ranking: 2,
    faculties: [
      { name: 'كلية الهندسة', nameEn: 'College of Engineering', specializations: [
        { name: 'قسم هندسة الطيران', nameEn: 'Aerospace Engineering Department' },
        { name: 'قسم الهندسة الطبية', nameEn: 'Biomedical Engineering Department' },
        { name: 'قسم هندسة الحاسب', nameEn: 'Computer Engineering Department' },
      ]},
    ],
  },
  { id: 'aou', name: 'الجامعة الأمريكية في الشارقة', nameEn: 'American University of Sharjah', country: 'الإمارات', city: 'الشارقة', type: 'خاصة', website: 'aus.edu', ranking: 3, faculties: [] },
  { id: 'aud', name: 'الجامعة الأمريكية في دبي', nameEn: 'American University in Dubai', country: 'الإمارات', city: 'دبي', type: 'خاصة', website: 'aud.edu', ranking: 4, faculties: [] },
  { id: 'zu', name: 'جامعة زايد', nameEn: 'Zayed University', country: 'الإمارات', city: 'دبي', type: 'حكومية', website: 'zu.ac.ae', ranking: 5, faculties: [] },
  { id: 'adu', name: 'جامعة أبوظبي', nameEn: 'Abu Dhabi University', country: 'الإمارات', city: 'أبوظبي', type: 'خاصة', website: 'adu.ac.ae', ranking: 6, faculties: [] },
  { id: 'uos', name: 'جامعة الشارقة', nameEn: 'University of Sharjah', country: 'الإمارات', city: 'الشارقة', type: 'حكومية', website: 'sharjah.ac.ae', ranking: 7, faculties: [] },
  { id: 'ajman', name: 'جامعة عجمان', nameEn: 'Ajman University', country: 'الإمارات', city: 'عجمان', type: 'خاصة', website: 'ajman.ac.ae', ranking: 8, faculties: [] },
];

// جامعات الكويت
export const kuwaitUniversities: University[] = [
  {
    id: 'ku',
    name: 'جامعة الكويت',
    nameEn: 'Kuwait University',
    country: 'الكويت',
    city: 'الكويت',
    type: 'حكومية',
    website: 'ku.edu.kw',
    ranking: 1,
    faculties: [
      { name: 'كلية العلوم', nameEn: 'Faculty of Science', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
      ]},
      { name: 'كلية الهندسة والبترول', nameEn: 'College of Engineering and Petroleum', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة الكيميائية', nameEn: 'Chemical Engineering Department' },
        { name: 'قسم هندسة البترول', nameEn: 'Petroleum Engineering Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'Faculty of Medicine', specializations: [
        { name: 'قسم الجراحة', nameEn: 'Surgery Department' },
        { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine Department' },
      ]},
    ],
  },
  { id: 'gust', name: 'جامعة الخليج للعلوم والتكنولوجيا', nameEn: 'Gulf University for Science and Technology', country: 'الكويت', city: 'الكويت', type: 'خاصة', website: 'gust.edu.kw', ranking: 2, faculties: [] },
  { id: 'aou-kuwait', name: 'الجامعة العربية المفتوحة - الكويت', nameEn: 'Arab Open University - Kuwait', country: 'الكويت', city: 'الكويت', type: 'خاصة', website: 'aou.edu.kw', ranking: 3, faculties: [] },
];

// جامعات قطر
export const qatarUniversities: University[] = [
  {
    id: 'qu',
    name: 'جامعة قطر',
    nameEn: 'Qatar University',
    country: 'قطر',
    city: 'الدوحة',
    type: 'حكومية',
    website: 'qu.edu.qa',
    ranking: 1,
    faculties: [
      { name: 'كلية العلوم', nameEn: 'College of Science', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
      ]},
      { name: 'كلية الهندسة', nameEn: 'College of Engineering', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'College of Medicine', specializations: [
        { name: 'قسم العلوم الطبية الأساسية', nameEn: 'Basic Medical Sciences Department' },
      ]},
    ],
  },
  {
    id: 'hamad-bin-khalifa',
    name: 'جامعة حمد بن خليفة',
    nameEn: 'Hamad Bin Khalifa University',
    country: 'قطر',
    city: 'الدوحة',
    type: 'حكومية',
    website: 'hbku.edu.qa',
    ranking: 2,
    faculties: [
      { name: 'كلية العلوم والهندسة', nameEn: 'College of Science and Engineering', specializations: [
        { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
        { name: 'قسم هندسة الأنظمة', nameEn: 'Systems Engineering Department' },
      ]},
    ],
  },
  { id: 'weill-cornell-qatar', name: 'كلية طب ويل كورنيل في قطر', nameEn: 'Weill Cornell Medicine - Qatar', country: 'قطر', city: 'الدوحة', type: 'خاصة', website: 'qatar-weill.cornell.edu', ranking: 3, faculties: [] },
  { id: 'carnegie-mellon-qatar', name: 'جامعة كارنيغي ميلون في قطر', nameEn: 'Carnegie Mellon University in Qatar', country: 'قطر', city: 'الدوحة', type: 'خاصة', website: 'qatar.cmu.edu', ranking: 4, faculties: [] },
  { id: 'northwestern-qatar', name: 'جامعة نورث وسترن في قطر', nameEn: 'Northwestern University in Qatar', country: 'قطر', city: 'الدوحة', type: 'خاصة', website: 'qatar.northwestern.edu', ranking: 5, faculties: [] },
];

// جامعات الأردن
export const jordanUniversities: University[] = [
  {
    id: 'ju',
    name: 'الجامعة الأردنية',
    nameEn: 'University of Jordan',
    country: 'الأردن',
    city: 'عمان',
    type: 'حكومية',
    website: 'ju.edu.jo',
    ranking: 1,
    faculties: [
      { name: 'كلية العلوم', nameEn: 'Faculty of Science', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
        { name: 'قسم الأحياء', nameEn: 'Biology Department' },
      ]},
      { name: 'كلية الهندسة', nameEn: 'Faculty of Engineering', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'Faculty of Medicine', specializations: [
        { name: 'قسم الجراحة', nameEn: 'Surgery Department' },
        { name: 'قسم الطب الباطني', nameEn: 'Internal Medicine Department' },
        { name: 'قسم طب الأطفال', nameEn: 'Pediatrics Department' },
      ]},
    ],
  },
  { id: 'just', name: 'جامعة العلوم والتكنولوجيا الأردنية', nameEn: 'Jordan University of Science and Technology', country: 'الأردن', city: 'إربد', type: 'حكومية', website: 'just.edu.jo', ranking: 2, faculties: [] },
  { id: 'yu', name: 'جامعة اليرموك', nameEn: 'Yarmouk University', country: 'الأردن', city: 'إربد', type: 'حكومية', website: 'yu.edu.jo', ranking: 3, faculties: [] },
  { id: 'hu', name: 'جامعة الهاشمية', nameEn: 'Hashemite University', country: 'الأردن', city: 'الزرقاء', type: 'حكومية', website: 'hu.edu.jo', ranking: 4, faculties: [] },
  { id: 'bau', name: 'جامعة البلقاء التطبيقية', nameEn: 'Balqa Applied University', country: 'الأردن', city: 'السلط', type: 'حكومية', website: 'bau.edu.jo', ranking: 5, faculties: [] },
  { id: 'mutah', name: 'جامعة مؤتة', nameEn: 'Mutah University', country: 'الأردن', city: 'الكرك', type: 'حكومية', website: 'mutah.edu.jo', ranking: 6, faculties: [] },
  { id: 'amman', name: 'جامعة عمان الأهلية', nameEn: 'Amman Ahliyya University', country: 'الأردن', city: 'عمان', type: 'خاصة', website: 'ammanu.edu.jo', ranking: 7, faculties: [] },
  { id: 'apu', name: 'جامعة آل البيت', nameEn: 'Al al-Bayt University', country: 'الأردن', city: 'المفرق', type: 'حكومية', website: 'aabu.edu.jo', ranking: 8, faculties: [] },
];

// جامعات لبنان
export const lebanonUniversities: University[] = [
  {
    id: 'aub',
    name: 'الجامعة الأمريكية في بيروت',
    nameEn: 'American University of Beirut',
    country: 'لبنان',
    city: 'بيروت',
    type: 'خاصة',
    website: 'aub.edu.lb',
    ranking: 1,
    faculties: [
      { name: 'كلية الآداب والعلوم', nameEn: 'Faculty of Arts and Sciences', specializations: [
        { name: 'قسم العلوم الطبيعية', nameEn: 'Natural Sciences Department' },
        { name: 'قسم العلوم الإنسانية', nameEn: 'Humanities Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'Faculty of Medicine', specializations: [
        { name: 'قسم العلوم الطبية الأساسية', nameEn: 'Basic Medical Sciences Department' },
        { name: 'قسم الطب السريري', nameEn: 'Clinical Medicine Department' },
      ]},
      { name: 'كلية الهندسة والعمارة', nameEn: 'Faculty of Engineering and Architecture', specializations: [
        { name: 'قسم الهندسة المدنية', nameEn: 'Civil Engineering Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
      ]},
    ],
  },
  { id: 'lu', name: 'الجامعة اللبنانية', nameEn: 'Lebanese University', country: 'لبنان', city: 'بيروت', type: 'حكومية', website: 'ul.edu.lb', ranking: 2, faculties: [] },
  { id: 'usj', name: 'جامعة القديس يوسف', nameEn: 'Saint Joseph University', country: 'لبنان', city: 'بيروت', type: 'خاصة', website: 'usj.edu.lb', ranking: 3, faculties: [] },
  { id: 'lau', name: 'الجامعة اللبنانية الأمريكية', nameEn: 'Lebanese American University', country: 'لبنان', city: 'بيروت', type: 'خاصة', website: 'lau.edu.lb', ranking: 4, faculties: [] },
  { id: 'bau-lebanon', name: 'جامعة بيروت العربية', nameEn: 'Beirut Arab University', country: 'لبنان', city: 'بيروت', type: 'خاصة', website: 'bau.edu.lb', ranking: 5, faculties: [] },
];

// ==================== الجامعات الدولية ====================

// جامعات الولايات المتحدة الأمريكية
export const usaUniversities: University[] = [
  {
    id: 'harvard',
    name: 'جامعة هارفارد',
    nameEn: 'Harvard University',
    country: 'الولايات المتحدة',
    city: 'كامبريدج',
    type: 'جامعة دولية',
    website: 'harvard.edu',
    ranking: 1,
    faculties: [
      { name: 'كلية الآداب والعلوم', nameEn: 'Faculty of Arts and Sciences', specializations: [
        { name: 'قسم العلوم الطبيعية', nameEn: 'Natural Sciences Department' },
        { name: 'قسم العلوم الاجتماعية', nameEn: 'Social Sciences Department' },
        { name: 'قسم العلوم الإنسانية', nameEn: 'Humanities Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'Harvard Medical School', specializations: [
        { name: 'قسم العلوم الطبية الحيوية', nameEn: 'Biomedical Sciences Department' },
        { name: 'قسم الطب السريري', nameEn: 'Clinical Medicine Department' },
        { name: 'قسم الصحة العامة', nameEn: 'Public Health Department' },
      ]},
      { name: 'كلية القانون', nameEn: 'Harvard Law School', specializations: [
        { name: 'قسم القانون المدني', nameEn: 'Civil Law Department' },
        { name: 'قسم القانون الجنائي', nameEn: 'Criminal Law Department' },
        { name: 'قسم القانون الدولي', nameEn: 'International Law Department' },
      ]},
      { name: 'كلية إدارة الأعمال', nameEn: 'Harvard Business School', specializations: [
        { name: 'قسم الإدارة', nameEn: 'Management Department' },
        { name: 'قسم التمويل', nameEn: 'Finance Department' },
        { name: 'قسم التسويق', nameEn: 'Marketing Department' },
      ]},
      { name: 'كلية الهندسة والعلوم التطبيقية', nameEn: 'Harvard John A. Paulson School of Engineering and Applied Sciences', specializations: [
        { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
        { name: 'قسم العلوم التطبيقية', nameEn: 'Applied Sciences Department' },
      ]},
    ],
  },
  {
    id: 'mit',
    name: 'معهد ماساتشوستس للتكنولوجيا',
    nameEn: 'Massachusetts Institute of Technology (MIT)',
    country: 'الولايات المتحدة',
    city: 'كامبريدج',
    type: 'جامعة دولية',
    website: 'mit.edu',
    ranking: 2,
    faculties: [
      { name: 'كلية الهندسة', nameEn: 'School of Engineering', specializations: [
        { name: 'قسم هندسة الطيران والفضاء', nameEn: 'Aeronautics and Astronautics Department' },
        { name: 'قسم الهندسة الكيميائية', nameEn: 'Chemical Engineering Department' },
        { name: 'قسم الهندسة المدنية والبيئية', nameEn: 'Civil and Environmental Engineering Department' },
        { name: 'قسم الهندسة الكهربائية وعلوم الحاسب', nameEn: 'Electrical Engineering and Computer Science Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
        { name: 'قسم العلوم النووية والهندسة', nameEn: 'Nuclear Science and Engineering Department' },
      ]},
      { name: 'كلية العلوم', nameEn: 'School of Science', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
        { name: 'قسم الأحياء', nameEn: 'Biology Department' },
        { name: 'قسم علوم الأرض والغلاف الجوي والكواكب', nameEn: 'Earth, Atmospheric and Planetary Sciences Department' },
      ]},
      { name: 'كلية العمارة والتخطيط', nameEn: 'School of Architecture and Planning', specializations: [
        { name: 'قسم العمارة', nameEn: 'Architecture Department' },
        { name: 'قسم التخطيط الحضري', nameEn: 'Urban Planning Department' },
      ]},
      { name: 'كلية الإدارة', nameEn: 'MIT Sloan School of Management', specializations: [
        { name: 'قسم إدارة الأعمال', nameEn: 'Business Administration Department' },
        { name: 'قسم التمويل', nameEn: 'Finance Department' },
      ]},
    ],
  },
  {
    id: 'stanford',
    name: 'جامعة ستانفورد',
    nameEn: 'Stanford University',
    country: 'الولايات المتحدة',
    city: 'ستانفورد',
    type: 'جامعة دولية',
    website: 'stanford.edu',
    ranking: 3,
    faculties: [
      { name: 'كلية الهندسة', nameEn: 'School of Engineering', specializations: [
        { name: 'قسم هندسة الطيران والفضاء', nameEn: 'Aeronautics and Astronautics Department' },
        { name: 'قسم الهندسة الكيميائية', nameEn: 'Chemical Engineering Department' },
        { name: 'قسم الهندسة المدنية والبيئية', nameEn: 'Civil and Environmental Engineering Department' },
        { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
        { name: 'قسم الهندسة الكهربائية', nameEn: 'Electrical Engineering Department' },
        { name: 'قسم الهندسة الميكانيكية', nameEn: 'Mechanical Engineering Department' },
      ]},
      { name: 'كلية الطب', nameEn: 'School of Medicine', specializations: [
        { name: 'قسم العلوم الطبية الحيوية', nameEn: 'Biomedical Sciences Department' },
        { name: 'قسم الطب السريري', nameEn: 'Clinical Medicine Department' },
      ]},
      { name: 'كلية إدارة الأعمال', nameEn: 'Stanford Graduate School of Business', specializations: [
        { name: 'قسم الإدارة', nameEn: 'Management Department' },
        { name: 'قسم التمويل', nameEn: 'Finance Department' },
      ]},
    ],
  },
  { id: 'caltech', name: 'معهد كاليفورنيا للتكنولوجيا', nameEn: 'California Institute of Technology (Caltech)', country: 'الولايات المتحدة', city: 'باسادينا', type: 'جامعة دولية', website: 'caltech.edu', ranking: 4, faculties: [] },
  { id: 'princeton', name: 'جامعة برينستون', nameEn: 'Princeton University', country: 'الولايات المتحدة', city: 'برينستون', type: 'جامعة دولية', website: 'princeton.edu', ranking: 5, faculties: [] },
  { id: 'columbia', name: 'جامعة كولومبيا', nameEn: 'Columbia University', country: 'الولايات المتحدة', city: 'نيويورك', type: 'جامعة دولية', website: 'columbia.edu', ranking: 6, faculties: [] },
  { id: 'chicago', name: 'جامعة شيكاغو', nameEn: 'University of Chicago', country: 'الولايات المتحدة', city: 'شيكاغو', type: 'جامعة دولية', website: 'uchicago.edu', ranking: 7, faculties: [] },
  { id: 'yale', name: 'جامعة ييل', nameEn: 'Yale University', country: 'الولايات المتحدة', city: 'نيو هيفن', type: 'جامعة دولية', website: 'yale.edu', ranking: 8, faculties: [] },
  { id: 'berkeley', name: 'جامعة كاليفورنيا - بيركلي', nameEn: 'University of California, Berkeley', country: 'الولايات المتحدة', city: 'بيركلي', type: 'جامعة دولية', website: 'berkeley.edu', ranking: 9, faculties: [] },
  { id: 'ucla', name: 'جامعة كاليفورنيا - لوس أنجلوس', nameEn: 'University of California, Los Angeles', country: 'الولايات المتحدة', city: 'لوس أنجلوس', type: 'جامعة دولية', website: 'ucla.edu', ranking: 10, faculties: [] },
  { id: 'umich', name: 'جامعة ميشيغان', nameEn: 'University of Michigan', country: 'الولايات المتحدة', city: 'آن آربر', type: 'جامعة دولية', website: 'umich.edu', ranking: 11, faculties: [] },
  { id: 'duke', name: 'جامعة ديوك', nameEn: 'Duke University', country: 'الولايات المتحدة', city: 'دورهام', type: 'جامعة دولية', website: 'duke.edu', ranking: 12, faculties: [] },
  { id: 'northwestern', name: 'جامعة نورث وسترن', nameEn: 'Northwestern University', country: 'الولايات المتحدة', city: 'إيفانستون', type: 'جامعة دولية', website: 'northwestern.edu', ranking: 13, faculties: [] },
  { id: 'upenn', name: 'جامعة بنسلفانيا', nameEn: 'University of Pennsylvania', country: 'الولايات المتحدة', city: 'فيلادلفيا', type: 'جامعة دولية', website: 'upenn.edu', ranking: 14, faculties: [] },
  { id: 'cornell', name: 'جامعة كورنيل', nameEn: 'Cornell University', country: 'الولايات المتحدة', city: 'إيثاكا', type: 'جامعة دولية', website: 'cornell.edu', ranking: 15, faculties: [] },
  { id: 'cmu', name: 'جامعة كارنيغي ميلون', nameEn: 'Carnegie Mellon University', country: 'الولايات المتحدة', city: 'بيتسبرغ', type: 'جامعة دولية', website: 'cmu.edu', ranking: 16, faculties: [] },
  { id: 'jhu', name: 'جامعة جونز هوبكنز', nameEn: 'Johns Hopkins University', country: 'الولايات المتحدة', city: 'بالتيمور', type: 'جامعة دولية', website: 'jhu.edu', ranking: 17, faculties: [] },
  { id: 'nyu', name: 'جامعة نيويورك', nameEn: 'New York University', country: 'الولايات المتحدة', city: 'نيويورك', type: 'جامعة دولية', website: 'nyu.edu', ranking: 18, faculties: [] },
  { id: 'usc', name: 'جامعة جنوب كاليفورنيا', nameEn: 'University of Southern California', country: 'الولايات المتحدة', city: 'لوس أنجلوس', type: 'جامعة دولية', website: 'usc.edu', ranking: 19, faculties: [] },
  { id: 'gatech', name: 'معهد جورجيا للتكنولوجيا', nameEn: 'Georgia Institute of Technology', country: 'الولايات المتحدة', city: 'أتلانتا', type: 'جامعة دولية', website: 'gatech.edu', ranking: 20, faculties: [] },
];

// جامعات المملكة المتحدة
export const ukUniversities: University[] = [
  {
    id: 'oxford',
    name: 'جامعة أكسفورد',
    nameEn: 'University of Oxford',
    country: 'المملكة المتحدة',
    city: 'أكسفورد',
    type: 'جامعة دولية',
    website: 'ox.ac.uk',
    ranking: 1,
    faculties: [
      { name: 'قسم العلوم الطبيعية', nameEn: 'Mathematical, Physical and Life Sciences Division', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
        { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
        { name: 'قسم الهندسة', nameEn: 'Engineering Science Department' },
      ]},
      { name: 'قسم العلوم الطبية', nameEn: 'Medical Sciences Division', specializations: [
        { name: 'قسم الطب السريري', nameEn: 'Clinical Medicine Department' },
        { name: 'قسم العلوم الطبية الحيوية', nameEn: 'Biomedical Sciences Department' },
      ]},
      { name: 'قسم العلوم الإنسانية', nameEn: 'Humanities Division', specializations: [
        { name: 'قسم التاريخ', nameEn: 'History Department' },
        { name: 'قسم الفلسفة', nameEn: 'Philosophy Department' },
        { name: 'قسم اللغات', nameEn: 'Languages Department' },
      ]},
      { name: 'قسم العلوم الاجتماعية', nameEn: 'Social Sciences Division', specializations: [
        { name: 'قسم الاقتصاد', nameEn: 'Economics Department' },
        { name: 'قسم القانون', nameEn: 'Law Department' },
        { name: 'قسم السياسة والعلاقات الدولية', nameEn: 'Politics and International Relations Department' },
      ]},
    ],
  },
  {
    id: 'cambridge',
    name: 'جامعة كامبريدج',
    nameEn: 'University of Cambridge',
    country: 'المملكة المتحدة',
    city: 'كامبريدج',
    type: 'جامعة دولية',
    website: 'cam.ac.uk',
    ranking: 2,
    faculties: [
      { name: 'كلية العلوم الفيزيائية', nameEn: 'School of Physical Sciences', specializations: [
        { name: 'قسم الكيمياء', nameEn: 'Chemistry Department' },
        { name: 'قسم الفيزياء', nameEn: 'Physics Department' },
        { name: 'قسم الرياضيات', nameEn: 'Mathematics Department' },
        { name: 'قسم علوم الحاسب', nameEn: 'Computer Science Department' },
      ]},
      { name: 'كلية التكنولوجيا', nameEn: 'School of Technology', specializations: [
        { name: 'قسم الهندسة', nameEn: 'Engineering Department' },
        { name: 'قسم العلوم التطبيقية', nameEn: 'Applied Sciences Department' },
      ]},
      { name: 'كلية العلوم الطبية', nameEn: 'School of Clinical Medicine', specializations: [
        { name: 'قسم الطب السريري', nameEn: 'Clinical Medicine Department' },
        { name: 'قسم العلوم الطبية الحيوية', nameEn: 'Biomedical Sciences Department' },
      ]},
    ],
  },
  { id: 'imperial', name: 'كلية إمبريال كوليدج لندن', nameEn: 'Imperial College London', country: 'المملكة المتحدة', city: 'لندن', type: 'جامعة دولية', website: 'imperial.ac.uk', ranking: 3, faculties: [] },
  { id: 'ucl', name: 'كلية لندن الجامعية', nameEn: 'University College London', country: 'المملكة المتحدة', city: 'لندن', type: 'جامعة دولية', website: 'ucl.ac.uk', ranking: 4, faculties: [] },
  { id: 'lse', name: 'كلية لندن للاقتصاد', nameEn: 'London School of Economics', country: 'المملكة المتحدة', city: 'لندن', type: 'جامعة دولية', website: 'lse.ac.uk', ranking: 5, faculties: [] },
  { id: 'edinburgh', name: 'جامعة إدنبرة', nameEn: 'University of Edinburgh', country: 'المملكة المتحدة', city: 'إدنبرة', type: 'جامعة دولية', website: 'ed.ac.uk', ranking: 6, faculties: [] },
  { id: 'manchester', name: 'جامعة مانشستر', nameEn: 'University of Manchester', country: 'المملكة المتحدة', city: 'مانشستر', type: 'جامعة دولية', website: 'manchester.ac.uk', ranking: 7, faculties: [] },
  { id: 'kings', name: 'كلية كينجز كوليدج لندن', nameEn: "King's College London", country: 'المملكة المتحدة', city: 'لندن', type: 'جامعة دولية', website: 'kcl.ac.uk', ranking: 8, faculties: [] },
  { id: 'bristol', name: 'جامعة بريستول', nameEn: 'University of Bristol', country: 'المملكة المتحدة', city: 'بريستول', type: 'جامعة دولية', website: 'bristol.ac.uk', ranking: 9, faculties: [] },
  { id: 'warwick', name: 'جامعة وارويك', nameEn: 'University of Warwick', country: 'المملكة المتحدة', city: 'كوفنتري', type: 'جامعة دولية', website: 'warwick.ac.uk', ranking: 10, faculties: [] },
  { id: 'glasgow', name: 'جامعة جلاسكو', nameEn: 'University of Glasgow', country: 'المملكة المتحدة', city: 'جلاسكو', type: 'جامعة دولية', website: 'gla.ac.uk', ranking: 11, faculties: [] },
  { id: 'birmingham', name: 'جامعة برمنجهام', nameEn: 'University of Birmingham', country: 'المملكة المتحدة', city: 'برمنجهام', type: 'جامعة دولية', website: 'birmingham.ac.uk', ranking: 12, faculties: [] },
  { id: 'sheffield', name: 'جامعة شيفيلد', nameEn: 'University of Sheffield', country: 'المملكة المتحدة', city: 'شيفيلد', type: 'جامعة دولية', website: 'sheffield.ac.uk', ranking: 13, faculties: [] },
  { id: 'leeds', name: 'جامعة ليدز', nameEn: 'University of Leeds', country: 'المملكة المتحدة', city: 'ليدز', type: 'جامعة دولية', website: 'leeds.ac.uk', ranking: 14, faculties: [] },
  { id: 'nottingham', name: 'جامعة نوتنجهام', nameEn: 'University of Nottingham', country: 'المملكة المتحدة', city: 'نوتنجهام', type: 'جامعة دولية', website: 'nottingham.ac.uk', ranking: 15, faculties: [] },
];

// جامعات أوروبا
export const europeUniversities: University[] = [
  // ألمانيا
  { id: 'tum', name: 'الجامعة التقنية في ميونخ', nameEn: 'Technical University of Munich', country: 'ألمانيا', city: 'ميونخ', type: 'جامعة دولية', website: 'tum.de', ranking: 1, faculties: [] },
  { id: 'lmu', name: 'جامعة لودفيج ماكسيميليان في ميونخ', nameEn: 'Ludwig Maximilian University of Munich', country: 'ألمانيا', city: 'ميونخ', type: 'جامعة دولية', website: 'lmu.de', ranking: 2, faculties: [] },
  { id: 'heidelberg', name: 'جامعة هايدلبرغ', nameEn: 'Heidelberg University', country: 'ألمانيا', city: 'هايدلبرغ', type: 'جامعة دولية', website: 'uni-heidelberg.de', ranking: 3, faculties: [] },
  { id: 'humboldt', name: 'جامعة هومبولت في برلين', nameEn: 'Humboldt University of Berlin', country: 'ألمانيا', city: 'برلين', type: 'جامعة دولية', website: 'hu-berlin.de', ranking: 4, faculties: [] },
  { id: 'rwth', name: 'جامعة راين فيستر فال التقنية في آخن', nameEn: 'RWTH Aachen University', country: 'ألمانيا', city: 'آخن', type: 'جامعة دولية', website: 'rwth-aachen.de', ranking: 5, faculties: [] },
  
  // فرنسا
  { id: 'paris-saclay', name: 'جامعة باريس ساكلاي', nameEn: 'Paris-Saclay University', country: 'فرنسا', city: 'باريس', type: 'جامعة دولية', website: 'universite-paris-saclay.fr', ranking: 1, faculties: [] },
  { id: 'sorbonne', name: 'جامعة السوربون', nameEn: 'Sorbonne University', country: 'فرنسا', city: 'باريس', type: 'جامعة دولية', website: 'sorbonne-universite.fr', ranking: 2, faculties: [] },
  { id: 'ens', name: 'المدرسة العليا للمعلمين', nameEn: 'École Normale Supérieure', country: 'فرنسا', city: 'باريس', type: 'جامعة دولية', website: 'ens.fr', ranking: 3, faculties: [] },
  { id: 'polytechnique', name: 'مدرسة البوليتكنيك', nameEn: 'École Polytechnique', country: 'فرنسا', city: 'باريس', type: 'جامعة دولية', website: 'polytechnique.edu', ranking: 4, faculties: [] },
  
  // سويسرا
  { id: 'eth', name: 'المعهد الفيدرالي السويسري للتكنولوجيا في زيورخ', nameEn: 'ETH Zurich', country: 'سويسرا', city: 'زيورخ', type: 'جامعة دولية', website: 'ethz.ch', ranking: 1, faculties: [] },
  { id: 'epfl', name: 'المعهد الفيدرالي السويسري للتكنولوجيا في لوزان', nameEn: 'EPFL', country: 'سويسرا', city: 'لوزان', type: 'جامعة دولية', website: 'epfl.ch', ranking: 2, faculties: [] },
  
  // هولندا
  { id: 'delft', name: 'جامعة دلفت للتكنولوجيا', nameEn: 'Delft University of Technology', country: 'هولندا', city: 'دلفت', type: 'جامعة دولية', website: 'tudelft.nl', ranking: 1, faculties: [] },
  { id: 'amsterdam', name: 'جامعة أمستردام', nameEn: 'University of Amsterdam', country: 'هولندا', city: 'أمستردام', type: 'جامعة دولية', website: 'uva.nl', ranking: 2, faculties: [] },
  { id: 'leiden', name: 'جامعة لايدن', nameEn: 'Leiden University', country: 'هولندا', city: 'لايدن', type: 'جامعة دولية', website: 'universiteitleiden.nl', ranking: 3, faculties: [] },
  
  // السويد
  { id: 'kth', name: 'المعهد الملكي للتكنولوجيا', nameEn: 'KTH Royal Institute of Technology', country: 'السويد', city: 'ستوكهولم', type: 'جامعة دولية', website: 'kth.se', ranking: 1, faculties: [] },
  { id: 'lund', name: 'جامعة لوند', nameEn: 'Lund University', country: 'السويد', city: 'لوند', type: 'جامعة دولية', website: 'lu.se', ranking: 2, faculties: [] },
  
  // إيطاليا
  { id: 'polimi', name: 'جامعة البوليتكنيك في ميلانو', nameEn: 'Politecnico di Milano', country: 'إيطاليا', city: 'ميلانو', type: 'جامعة دولية', website: 'polimi.it', ranking: 1, faculties: [] },
  { id: 'sapienza', name: 'جامعة سابينزا', nameEn: 'Sapienza University of Rome', country: 'إيطاليا', city: 'روما', type: 'جامعة دولية', website: 'uniroma1.it', ranking: 2, faculties: [] },
  { id: 'unibo', name: 'جامعة بولونيا', nameEn: 'University of Bologna', country: 'إيطاليا', city: 'بولونيا', type: 'جامعة دولية', website: 'unibo.it', ranking: 3, faculties: [] },
  
  // إسبانيا
  { id: 'upc', name: 'الجامعة التقنية في كاتالونيا', nameEn: 'Universitat Politècnica de Catalunya', country: 'إسبانيا', city: 'برشلونة', type: 'جامعة دولية', website: 'upc.edu', ranking: 1, faculties: [] },
  { id: 'upm', name: 'الجامعة التقنية في مدريد', nameEn: 'Universidad Politécnica de Madrid', country: 'إسبانيا', city: 'مدريد', type: 'جامعة دولية', website: 'upm.es', ranking: 2, faculties: [] },
  
  // بلجيكا
  { id: 'ku-leuven', name: 'جامعة كي يو لوفين', nameEn: 'KU Leuven', country: 'بلجيكا', city: 'لوفين', type: 'جامعة دولية', website: 'kuleuven.be', ranking: 1, faculties: [] },
];

// جامعات آسيا
export const asiaUniversities: University[] = [
  // الصين
  { id: 'tsinghua', name: 'جامعة تسينغهوا', nameEn: 'Tsinghua University', country: 'الصين', city: 'بكين', type: 'جامعة دولية', website: 'tsinghua.edu.cn', ranking: 1, faculties: [] },
  { id: 'peking', name: 'جامعة بكين', nameEn: 'Peking University', country: 'الصين', city: 'بكين', type: 'جامعة دولية', website: 'pku.edu.cn', ranking: 2, faculties: [] },
  { id: 'fudan', name: 'جامعة فودان', nameEn: 'Fudan University', country: 'الصين', city: 'شنغهاي', type: 'جامعة دولية', website: 'fudan.edu.cn', ranking: 3, faculties: [] },
  { id: 'sjtu', name: 'جامعة شانغهاي جياو تونغ', nameEn: 'Shanghai Jiao Tong University', country: 'الصين', city: 'شنغهاي', type: 'جامعة دولية', website: 'sjtu.edu.cn', ranking: 4, faculties: [] },
  { id: 'zju', name: 'جامعة تشجيانغ', nameEn: 'Zhejiang University', country: 'الصين', city: 'هانغتشو', type: 'جامعة دولية', website: 'zju.edu.cn', ranking: 5, faculties: [] },
  
  // اليابان
  { id: 'tokyo', name: 'جامعة طوكيو', nameEn: 'University of Tokyo', country: 'اليابان', city: 'طوكيو', type: 'جامعة دولية', website: 'u-tokyo.ac.jp', ranking: 1, faculties: [] },
  { id: 'kyoto', name: 'جامعة كيوتو', nameEn: 'Kyoto University', country: 'اليابان', city: 'كيوتو', type: 'جامعة دولية', website: 'kyoto-u.ac.jp', ranking: 2, faculties: [] },
  { id: 'osaka', name: 'جامعة أوساكا', nameEn: 'Osaka University', country: 'اليابان', city: 'أوساكا', type: 'جامعة دولية', website: 'osaka-u.ac.jp', ranking: 3, faculties: [] },
  { id: 'tokyo-tech', name: 'معهد طوكيو للتكنولوجيا', nameEn: 'Tokyo Institute of Technology', country: 'اليابان', city: 'طوكيو', type: 'جامعة دولية', website: 'titech.ac.jp', ranking: 4, faculties: [] },
  
  // كوريا الجنوبية
  { id: 'snu', name: 'جامعة سول الوطنية', nameEn: 'Seoul National University', country: 'كوريا الجنوبية', city: 'سول', type: 'جامعة دولية', website: 'snu.ac.kr', ranking: 1, faculties: [] },
  { id: 'kaist', name: 'معهد كوريا المتقدم للعلوم والتكنولوجيا', nameEn: 'KAIST', country: 'كوريا الجنوبية', city: 'دايجون', type: 'جامعة دولية', website: 'kaist.ac.kr', ranking: 2, faculties: [] },
  { id: 'yonsei', name: 'جامعة يونسي', nameEn: 'Yonsei University', country: 'كوريا الجنوبية', city: 'سول', type: 'جامعة دولية', website: 'yonsei.ac.kr', ranking: 3, faculties: [] },
  { id: 'korea-uni', name: 'جامعة كوريا', nameEn: 'Korea University', country: 'كوريا الجنوبية', city: 'سول', type: 'جامعة دولية', website: 'korea.edu', ranking: 4, faculties: [] },
  
  // سنغافورة
  { id: 'nus', name: 'الجامعة الوطنية في سنغافورة', nameEn: 'National University of Singapore', country: 'سنغافورة', city: 'سنغافورة', type: 'جامعة دولية', website: 'nus.edu.sg', ranking: 1, faculties: [] },
  { id: 'ntu', name: 'جامعة نانيانغ التقنية', nameEn: 'Nanyang Technological University', country: 'سنغافورة', city: 'سنغافورة', type: 'جامعة دولية', website: 'ntu.edu.sg', ranking: 2, faculties: [] },
  
  // هونغ كونغ
  { id: 'hku', name: 'جامعة هونغ كونغ', nameEn: 'University of Hong Kong', country: 'هونغ كونغ', city: 'هونغ كونغ', type: 'جامعة دولية', website: 'hku.hk', ranking: 1, faculties: [] },
  { id: 'ust', name: 'جامعة هونغ كونغ للعلوم والتكنولوجيا', nameEn: 'HKUST', country: 'هونغ كونغ', city: 'هونغ كونغ', type: 'جامعة دولية', website: 'ust.hk', ranking: 2, faculties: [] },
  { id: 'cuhk', name: 'الجامعة الصينية في هونغ كونغ', nameEn: 'Chinese University of Hong Kong', country: 'هونغ كونغ', city: 'هونغ كونغ', type: 'جامعة دولية', website: 'cuhk.edu.hk', ranking: 3, faculties: [] },
  
  // الهند
  { id: 'iit-delhi', name: 'المعهد الهندي للتكنولوجيا في دلهي', nameEn: 'IIT Delhi', country: 'الهند', city: 'نيودلهي', type: 'جامعة دولية', website: 'iitd.ac.in', ranking: 1, faculties: [] },
  { id: 'iit-bombay', name: 'المعهد الهندي للتكنولوجيا في بومباي', nameEn: 'IIT Bombay', country: 'الهند', city: 'مومباي', type: 'جامعة دولية', website: 'iitb.ac.in', ranking: 2, faculties: [] },
  { id: 'iisc', name: 'المعهد الهندي للعلوم', nameEn: 'Indian Institute of Science', country: 'الهند', city: 'بنغالور', type: 'جامعة دولية', website: 'iisc.ac.in', ranking: 3, faculties: [] },
];

// جامعات كندا
export const canadaUniversities: University[] = [
  { id: 'toronto', name: 'جامعة تورنتو', nameEn: 'University of Toronto', country: 'كندا', city: 'تورنتو', type: 'جامعة دولية', website: 'utoronto.ca', ranking: 1, faculties: [] },
  { id: 'ubc', name: 'جامعة كولومبيا البريطانية', nameEn: 'University of British Columbia', country: 'كندا', city: 'فانكوفر', type: 'جامعة دولية', website: 'ubc.ca', ranking: 2, faculties: [] },
  { id: 'mcgill', name: 'جامعة ماكجيل', nameEn: 'McGill University', country: 'كندا', city: 'مونتريال', type: 'جامعة دولية', website: 'mcgill.ca', ranking: 3, faculties: [] },
  { id: 'waterloo', name: 'جامعة واترلو', nameEn: 'University of Waterloo', country: 'كندا', city: 'واترلو', type: 'جامعة دولية', website: 'uwaterloo.ca', ranking: 4, faculties: [] },
  { id: 'montreal', name: 'جامعة مونتريال', nameEn: 'Université de Montréal', country: 'كندا', city: 'مونتريال', type: 'جامعة دولية', website: 'umontreal.ca', ranking: 5, faculties: [] },
  { id: 'alberta', name: 'جامعة ألبرتا', nameEn: 'University of Alberta', country: 'كندا', city: 'إدمونتون', type: 'جامعة دولية', website: 'ualberta.ca', ranking: 6, faculties: [] },
];

// جامعات أستراليا
export const australiaUniversities: University[] = [
  { id: 'anu', name: 'الجامعة الوطنية الأسترالية', nameEn: 'Australian National University', country: 'أستراليا', city: 'كانبيرا', type: 'جامعة دولية', website: 'anu.edu.au', ranking: 1, faculties: [] },
  { id: 'melbourne', name: 'جامعة ملبورن', nameEn: 'University of Melbourne', country: 'أستراليا', city: 'ملبورن', type: 'جامعة دولية', website: 'unimelb.edu.au', ranking: 2, faculties: [] },
  { id: 'sydney', name: 'جامعة سيدني', nameEn: 'University of Sydney', country: 'أستراليا', city: 'سيدني', type: 'جامعة دولية', website: 'sydney.edu.au', ranking: 3, faculties: [] },
  { id: 'nsw', name: 'جامعة نيو ساوث ويلز', nameEn: 'UNSW Sydney', country: 'أستراليا', city: 'سيدني', type: 'جامعة دولية', website: 'unsw.edu.au', ranking: 4, faculties: [] },
  { id: 'uq', name: 'جامعة كوينزلاند', nameEn: 'University of Queensland', country: 'أستراليا', city: 'بريسبان', type: 'جامعة دولية', website: 'uq.edu.au', ranking: 5, faculties: [] },
  { id: 'monash', name: 'جامعة موناش', nameEn: 'Monash University', country: 'أستراليا', city: 'ملبورن', type: 'جامعة دولية', website: 'monash.edu', ranking: 6, faculties: [] },
];

// المراكز البحثية الدولية
export const internationalResearchCenters: University[] = [
  {
    id: 'cern',
    name: 'المنظمة الأوروبية للبحث النووي',
    nameEn: 'CERN',
    country: 'سويسرا',
    city: 'جنيف',
    type: 'مركز بحثي',
    website: 'cern.ch',
    faculties: [
      { name: 'قسم فيزياء الجسيمات', nameEn: 'Particle Physics Department', specializations: [
        { name: 'فيزياء الجسيمات الأولية', nameEn: 'Elementary Particle Physics' },
        { name: 'فيزياء المسرعات', nameEn: 'Accelerator Physics' },
      ]},
    ],
  },
  {
    id: 'nasa',
    name: 'وكالة ناسا للفضاء',
    nameEn: 'NASA',
    country: 'الولايات المتحدة',
    city: 'واشنطن',
    type: 'مركز بحثي',
    website: 'nasa.gov',
    faculties: [
      { name: 'قسم علوم الفضاء', nameEn: 'Space Science Department', specializations: [
        { name: 'علم الفلك', nameEn: 'Astronomy' },
        { name: 'علم الكواكب', nameEn: 'Planetary Science' },
        { name: 'علوم الأرض', nameEn: 'Earth Sciences' },
      ]},
    ],
  },
  {
    id: 'who',
    name: 'منظمة الصحة العالمية',
    nameEn: 'World Health Organization',
    country: 'سويسرا',
    city: 'جنيف',
    type: 'مركز بحثي',
    website: 'who.int',
    faculties: [
      { name: 'قسم الصحة العامة', nameEn: 'Public Health Department', specializations: [
        { name: 'الأمراض المعدية', nameEn: 'Infectious Diseases' },
        { name: 'الأمراض غير المعدية', nameEn: 'Non-communicable Diseases' },
        { name: 'صحة الأم والطفل', nameEn: 'Maternal and Child Health' },
      ]},
    ],
  },
  {
    id: 'max-planck',
    name: 'جمعية ماكس بلانك',
    nameEn: 'Max Planck Society',
    country: 'ألمانيا',
    city: 'ميونخ',
    type: 'مركز بحثي',
    website: 'mpg.de',
    faculties: [
      { name: 'معهد الفيزياء', nameEn: 'Institute of Physics', specializations: [
        { name: 'فيزياء الكم', nameEn: 'Quantum Physics' },
        { name: 'فيزياء الجسيمات', nameEn: 'Particle Physics' },
      ]},
      { name: 'معهد الكيمياء', nameEn: 'Institute of Chemistry', specializations: [
        { name: 'الكيمياء الحيوية', nameEn: 'Biochemistry' },
        { name: 'الكيمياء الفيزيائية', nameEn: 'Physical Chemistry' },
      ]},
    ],
  },
  { id: 'nih', name: 'معاهد الصحة الوطنية الأمريكية', nameEn: 'National Institutes of Health (NIH)', country: 'الولايات المتحدة', city: 'بيثيسدا', type: 'مركز بحثي', website: 'nih.gov', faculties: [] },
  { id: 'fhi', name: 'معهد فريتس هابر', nameEn: 'Fritz Haber Institute', country: 'ألمانيا', city: 'برلين', type: 'مركز بحثي', website: 'fhi-berlin.mpg.de', faculties: [] },
  { id: 'cnrs', name: 'المركز الوطني للبحث العلمي', nameEn: 'CNRS', country: 'فرنسا', city: 'باريس', type: 'مركز بحثي', website: 'cnrs.fr', faculties: [] },
  { id: 'riken', name: 'معهد ريكين', nameEn: 'RIKEN', country: 'اليابان', city: 'سايتاما', type: 'مركز بحثي', website: 'riken.jp', faculties: [] },
  { id: 'csiro', name: 'منظمة البحث العلمي والصناعي الكومنولث', nameEn: 'CSIRO', country: 'أستراليا', city: 'كانبيرا', type: 'مركز بحثي', website: 'csiro.au', faculties: [] },
];

// جمع جميع المؤسسات
export const allInstitutions: University[] = [
  ...egyptianGovernmentUniversities,
  ...otherEgyptianGovernmentUniversities,
  ...egyptianPrivateUniversities,
  ...egyptianTechnicalInstitutes,
  ...egyptianResearchCenters,
  ...saudiUniversities,
  ...uaeUniversities,
  ...kuwaitUniversities,
  ...qatarUniversities,
  ...jordanUniversities,
  ...lebanonUniversities,
  ...usaUniversities,
  ...ukUniversities,
  ...europeUniversities,
  ...asiaUniversities,
  ...canadaUniversities,
  ...australiaUniversities,
  ...internationalResearchCenters,
];

// قائمة الدول المتاحة
export const countriesList = [
  { id: 'egypt', name: 'مصر', nameEn: 'Egypt' },
  { id: 'saudi', name: 'السعودية', nameEn: 'Saudi Arabia' },
  { id: 'uae', name: 'الإمارات', nameEn: 'UAE' },
  { id: 'kuwait', name: 'الكويت', nameEn: 'Kuwait' },
  { id: 'qatar', name: 'قطر', nameEn: 'Qatar' },
  { id: 'jordan', name: 'الأردن', nameEn: 'Jordan' },
  { id: 'lebanon', name: 'لبنان', nameEn: 'Lebanon' },
  { id: 'usa', name: 'الولايات المتحدة', nameEn: 'USA' },
  { id: 'uk', name: 'المملكة المتحدة', nameEn: 'UK' },
  { id: 'germany', name: 'ألمانيا', nameEn: 'Germany' },
  { id: 'france', name: 'فرنسا', nameEn: 'France' },
  { id: 'switzerland', name: 'سويسرا', nameEn: 'Switzerland' },
  { id: 'netherlands', name: 'هولندا', nameEn: 'Netherlands' },
  { id: 'sweden', name: 'السويد', nameEn: 'Sweden' },
  { id: 'italy', name: 'إيطاليا', nameEn: 'Italy' },
  { id: 'spain', name: 'إسبانيا', nameEn: 'Spain' },
  { id: 'belgium', name: 'بلجيكا', nameEn: 'Belgium' },
  { id: 'china', name: 'الصين', nameEn: 'China' },
  { id: 'japan', name: 'اليابان', nameEn: 'Japan' },
  { id: 'south-korea', name: 'كوريا الجنوبية', nameEn: 'South Korea' },
  { id: 'singapore', name: 'سنغافورة', nameEn: 'Singapore' },
  { id: 'hong-kong', name: 'هونغ كونغ', nameEn: 'Hong Kong' },
  { id: 'india', name: 'الهند', nameEn: 'India' },
  { id: 'canada', name: 'كندا', nameEn: 'Canada' },
  { id: 'australia', name: 'أستراليا', nameEn: 'Australia' },
];

// تصدير جميع الجامعات
export const allUniversities = allInstitutions;

// دالة للحصول على الجامعات حسب الدولة
export const getUniversitiesByCountry = (country: string): University[] => {
  const countryMap: Record<string, University[]> = {
    'مصر': [...egyptianGovernmentUniversities, ...otherEgyptianGovernmentUniversities, ...egyptianPrivateUniversities, ...egyptianTechnicalInstitutes, ...egyptianResearchCenters],
    'السعودية': saudiUniversities,
    'الإمارات': uaeUniversities,
    'الكويت': kuwaitUniversities,
    'قطر': qatarUniversities,
    'الأردن': jordanUniversities,
    'لبنان': lebanonUniversities,
    'الولايات المتحدة': usaUniversities,
    'المملكة المتحدة': ukUniversities,
    'ألمانيا': europeUniversities.filter(u => u.country === 'ألمانيا'),
    'فرنسا': europeUniversities.filter(u => u.country === 'فرنسا'),
    'سويسرا': europeUniversities.filter(u => u.country === 'سويسرا'),
    'هولندا': europeUniversities.filter(u => u.country === 'هولندا'),
    'السويد': europeUniversities.filter(u => u.country === 'السويد'),
    'إيطاليا': europeUniversities.filter(u => u.country === 'إيطاليا'),
    'إسبانيا': europeUniversities.filter(u => u.country === 'إسبانيا'),
    'بلجيكا': europeUniversities.filter(u => u.country === 'بلجيكا'),
    'الصين': asiaUniversities.filter(u => u.country === 'الصين'),
    'اليابان': asiaUniversities.filter(u => u.country === 'اليابان'),
    'كوريا الجنوبية': asiaUniversities.filter(u => u.country === 'كوريا الجنوبية'),
    'سنغافورة': asiaUniversities.filter(u => u.country === 'سنغافورة'),
    'هونغ كونغ': asiaUniversities.filter(u => u.country === 'هونغ كونغ'),
    'الهند': asiaUniversities.filter(u => u.country === 'الهند'),
    'كندا': canadaUniversities,
    'أستراليا': australiaUniversities,
  };
  
  return countryMap[country] || [];
};

// دالة للحصول على جميع الكليات من جميع الجامعات
export const getAllFaculties = (): { name: string; nameEn: string; count: number }[] => {
  const facultiesMap = new Map<string, { nameEn: string; count: number }>();
  
  allInstitutions.forEach(university => {
    university.faculties.forEach(faculty => {
      const existing = facultiesMap.get(faculty.name);
      if (existing) {
        existing.count++;
      } else {
        facultiesMap.set(faculty.name, { nameEn: faculty.nameEn, count: 1 });
      }
    });
  });
  
  return Array.from(facultiesMap.entries()).map(([name, data]) => ({
    name,
    nameEn: data.nameEn,
    count: data.count
  }));
};

// دالة للحصول على جميع التخصصات
export const getAllSpecializations = (): { name: string; nameEn: string; faculty: string }[] => {
  const specializations: { name: string; nameEn: string; faculty: string }[] = [];
  
  allInstitutions.forEach(university => {
    university.faculties.forEach(faculty => {
      faculty.specializations.forEach(spec => {
        specializations.push({
          name: spec.name,
          nameEn: spec.nameEn,
          faculty: faculty.name
        });
      });
    });
  });
  
  return specializations;
};

// دالة للبحث في المؤسسات
export const searchInstitutions = (query: string, filters?: {
  country?: string;
  type?: string;
}): University[] => {
  let results = allInstitutions;
  
  if (filters?.country) {
    results = results.filter(u => u.country === filters.country);
  }
  
  if (filters?.type) {
    results = results.filter(u => u.type === filters.type);
  }
  
  if (query) {
    const lowerQuery = query.toLowerCase();
    results = results.filter(u => 
      u.name.toLowerCase().includes(lowerQuery) ||
      u.nameEn.toLowerCase().includes(lowerQuery) ||
      u.city?.toLowerCase().includes(lowerQuery)
    );
  }
  
  return results;
};

// تصدير جميع البيانات
export const universitiesDB = {
  egyptianGovernmentUniversities,
  otherEgyptianGovernmentUniversities,
  egyptianPrivateUniversities,
  egyptianTechnicalInstitutes,
  egyptianResearchCenters,
  saudiUniversities,
  uaeUniversities,
  kuwaitUniversities,
  qatarUniversities,
  jordanUniversities,
  lebanonUniversities,
  usaUniversities,
  ukUniversities,
  europeUniversities,
  asiaUniversities,
  canadaUniversities,
  australiaUniversities,
  internationalResearchCenters,
  allInstitutions,
  countriesList,
  allUniversities,
  getUniversitiesByCountry,
  getAllFaculties,
  getAllSpecializations,
  searchInstitutions,
};

export default universitiesDB;
