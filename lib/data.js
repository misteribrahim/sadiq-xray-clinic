export const clinic = {
  name: 'Sadiq Digital X-Ray Clinic',
  doctor: 'Aslat Khan',
  years: '20+',
  phone: '+923005720551',       // TODO: change
  whatsapp: '923005720551',       // TODO: change (no + sign)
  address: 'Ishfaq Plaza Takht Bhai', // TODO: change
  hours: 'Mon - Sat, 2:00 PM - 7:00 PM', // TODO: change
  fullAddress: 'Ashfaq Plaza, Opposite Old MCB, Main Bazaar / Mardan, Main Malakand Rd, Takht Bhai, 23160, Pakistan',
  site: 'https://www.sadiqxray.com',
};
export const mapQuery = encodeURIComponent('Ashfaq Plaza, Opposite Old MCB, Main Bazaar, Main Malakand Rd, Takht Bhai, 23160, Pakistan');
export const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const mapDirections = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

export const faqs = [
  ['Where is Sadiq Digital X-Ray Clinic located?', 'We are at Ashfaq Plaza, opposite Old MCB, Main Bazaar, Main Malakand Road, Takht Bhai, Mardan, 23160. Open our Google Maps page for directions.'],
  ['What are the clinic timings?', 'We are open Monday to Saturday, 2:00 PM to 7:00 PM.'],
  ['Which X-ray tests are available in Takht Bhai?', 'Digital chest X-ray, skull X-ray, bone X-ray, backbone (spine) X-ray and hand and joint X-ray.'],
  ['Do I need an appointment?', 'You can walk in during clinic hours, or call or WhatsApp us first on +92 300 5720551 to save waiting time.'],
  ['Is digital X-ray safe?', 'Digital X-ray uses a low radiation dose. Tell the technician if you are or may be pregnant before the test.'],
];

export const services = [
  {
    slug: 'skull-xray', img: '/images/skull-xray.jpg', title: 'Skull X-ray', short: 'Head, sinus and facial bones.',
    paths: '<path d="M50 10C28 10 15 26 15 45c0 12 6 20 12 25v14h46V70c6-5 12-13 12-25C85 26 72 10 50 10z"/><circle cx="37" cy="46" r="8"/><circle cx="63" cy="46" r="8"/><path d="M50 56l-4 10h8zM38 84v-8M46 84v-8M54 84v-8M62 84v-8"/>',
    intro: 'A skull X-ray gives a clear image of the bones of the head, including the cranium, facial bones, jaw and sinuses.',
    shows: ['Fractures of the skull and face', 'Sinus problems and infections', 'Bone abnormalities or swelling', 'Injury after a fall or accident'],
    when: 'Doctors usually ask for it after a head injury, for long-lasting sinus pain, or to check facial and jaw bones.',
    prep: 'Remove earrings, hair clips, glasses, dentures and any metal near the head.',
    time: 'About 5 to 10 minutes',
  },
  {
    slug: 'chest-xray', img: '/images/chest-xray.jpg', title: 'Chest X-ray', short: 'Lungs, ribs and heart outline.',
    paths: '<path d="M50 8v84"/><path d="M50 22C30 22 16 30 12 50M50 36C32 36 20 42 16 60M50 50C34 50 24 56 22 70M50 22c20 0 34 8 38 28M50 36c18 0 30 6 34 24M50 50c16 0 26 6 28 20"/><path d="M40 12h20"/>',
    intro: 'A chest X-ray is the most common X-ray test. It shows the lungs, ribs, heart outline and the airways in one quick image.',
    shows: ['Chest infections such as pneumonia', 'Fluid or air around the lungs', 'Heart size and outline', 'Rib fractures'],
    when: 'Recommended for long cough, breathing difficulty, chest pain, fever, or as part of a routine medical check.',
    prep: 'Remove necklaces and metal items. Wear light clothing or a gown. Tell the technician if you may be pregnant.',
    time: 'About 5 minutes',
  },
  {
    slug: 'bone-xray', img: '/images/bone-xray.jpg', title: 'Bone X-ray', short: 'Fractures in arms, legs and joints.',
    paths: '<path d="M30 74L70 26"/><path d="M22 66a9 9 0 1 0-8 10 9 9 0 0 0 10 8M34 82a9 9 0 1 0 8-10"/><path d="M78 34a9 9 0 1 0 8-10 9 9 0 0 0-10-8M66 18a9 9 0 1 0-8 10"/>',
    intro: 'A bone X-ray finds breaks, cracks and changes in the arms, legs, hips, shoulders and other bones.',
    shows: ['Broken or cracked bones', 'Joint damage and arthritis', 'Bone infection or growth problems', 'Healing progress after a fracture'],
    when: 'Recommended after an injury, for bone or joint pain that does not go away, or to check how a fracture is healing.',
    prep: 'Keep the injured area still. Remove jewellery and metal near the area. Wear loose clothing.',
    time: 'About 5 to 15 minutes',
  },
  {
    slug: 'backbone-xray', img: '/images/backbone-xray.jpg', title: 'Backbone X-ray', short: 'Neck, upper and lower spine.',
    paths: '<rect x="36" y="6" width="28" height="12" rx="5"/><rect x="34" y="22" width="32" height="12" rx="5"/><rect x="32" y="38" width="36" height="13" rx="5"/><rect x="30" y="55" width="40" height="14" rx="5"/><rect x="32" y="73" width="36" height="13" rx="5"/><path d="M50 4v90M20 30h12M68 30h12M18 62h12M70 62h12"/>',
    intro: 'A spine X-ray shows the vertebrae of the neck, upper back and lower back, and how they line up.',
    shows: ['Spine curve problems such as scoliosis', 'Disc space narrowing', 'Fractures of the vertebrae', 'Arthritis and bone spurs'],
    when: 'Recommended for neck or back pain, injury, posture concerns, or before and after spine treatment.',
    prep: 'Remove belts, jewellery and any metal on the back. Wear a gown if asked.',
    time: 'About 10 to 15 minutes',
  },
  {
    slug: 'hand-joint-xray', img: '/images/hand-joint-xray.jpg', title: 'Hand and Joint X-ray', short: 'Wrists, fingers, knees and more.',
    paths: '<path d="M30 92V58L20 40a5 5 0 0 1 9-4l7 12V16a5 5 0 0 1 10 0v28V10a5 5 0 0 1 10 0v34V16a5 5 0 0 1 10 0v36l8-14a5 5 0 0 1 9 4L72 70v22z"/>',
    intro: 'This X-ray checks the small bones and joints of the hands, wrists, fingers, knees, ankles and feet.',
    shows: ['Finger and wrist fractures', 'Arthritis in joints', 'Joint swelling and bone changes', 'Foreign objects in soft tissue'],
    when: 'Recommended for joint pain, swelling, stiffness or after a fall or sports injury.',
    prep: 'Remove rings, watches and bracelets. Keep the joint relaxed when positioned.',
    time: 'About 5 to 10 minutes',
  },
];

export const guides = [
  {
    slug: 'chest-xray-preparation', title: 'How to Prepare for a Chest X-ray',
    description: 'Simple preparation tips for a chest X-ray in Takht Bhai: what to wear, what to remove, how long it takes and when you get your report at Sadiq Digital X-Ray Clinic.',
    intro: 'A chest X-ray takes only a few minutes, and a little preparation helps you get a clear image the first time.',
    sections: [
      ['What to wear', 'Wear light, loose clothing without metal buttons, zips or prints over the chest. You may be asked to change into a gown so nothing blocks the image.'],
      ['What to remove', 'Take off necklaces, lockets, earrings and any metal items on your chest and neck. Keep your hair tied up if it falls over your shoulders.'],
      ['Tell the technician', 'Always tell the technician if you are pregnant or may be pregnant, so extra care can be taken. Also mention if you have a pacemaker or metal implants.'],
      ['During the test', 'You will stand facing the X-ray plate and hold your breath for a few seconds while the image is taken. It is completely painless.'],
      ['Your report', 'At Sadiq Digital X-Ray Clinic your digital film and report are prepared the same day, so you can share them with your doctor quickly.'],
    ],
  },
  {
    slug: 'fracture-xray-guide', title: 'Bone Fracture X-ray: What to Expect',
    description: 'Suspect a broken bone? Learn how a fracture X-ray works, which views are taken, and how quickly you can get a bone X-ray in Takht Bhai and Mardan.',
    intro: 'When a bone may be broken, an X-ray is the fastest way to see the fracture and plan treatment.',
    sections: [
      ['Signs you may need an X-ray', 'Severe pain after a fall or accident, swelling, bruising, a limb that looks bent or deformed, or pain that does not improve in a day or two.'],
      ['Which views are taken', 'Usually two views of the injured bone are taken from different angles. Sometimes the joint above and below is included so nothing is missed.'],
      ['Before you come', 'Keep the injured part still and supported. Remove rings, watches and bangles near the injury, as swelling can make them tight. Bring your doctor slip if you have one.'],
      ['After the X-ray', 'Your doctor uses the film to decide whether you need a plaster, a splint or a referral. Follow-up X-rays check how the bone is healing.'],
    ],
  },
  {
    slug: 'xray-safety-and-pregnancy', title: 'Is X-ray Safe? Radiation and Pregnancy Guide',
    description: 'How safe is a digital X-ray? Learn about low-dose digital imaging, radiation protection, and what to do if you are pregnant before an X-ray in Takht Bhai.',
    intro: 'Modern digital X-ray uses a low radiation dose, but it is still important to use it wisely and safely.',
    sections: [
      ['Digital means lower dose', 'Digital X-ray systems need less radiation than old film systems and produce sharper images, so repeat X-rays are rarely needed.'],
      ['If you are pregnant', 'Tell the technician before the test if you are or may be pregnant. Many X-rays can still be done safely with shielding, or your doctor may choose to wait.'],
      ['For children', 'Children are given the lowest dose needed for a clear image, and a parent can usually stay nearby wearing a protective apron.'],
      ['Only when needed', 'An X-ray should be done when your doctor needs it for diagnosis. Bring your doctor slip so exactly the right views are taken, nothing extra.'],
    ],
  },
  {
    slug: 'urdu-chest-xray-guide', lang: 'ur', title: 'سینے کا ایکسرے (Chest X-ray) — تیاری کی مکمل رہنمائی',
    description: 'تخت بھائی میں سینے کے ایکسرے (Chest X-ray Takht Bhai) کی تیاری: کیا پہنیں، کیا اتاریں، ٹیسٹ میں کتنا وقت لگتا ہے اور رپورٹ کب ملتی ہے — صادق ڈیجیٹل ایکسرے کلینک، اشفاق پلازہ، مین مالاکنڈ روڈ۔',
    intro: 'سینے کا ایکسرے چند منٹ میں ہو جاتا ہے۔ تھوڑی سی تیاری سے پہلی ہی بار صاف اور واضح تصویر مل جاتی ہے، جس سے آپ کے ڈاکٹر کو تشخیص میں آسانی ہوتی ہے۔',
    sections: [
      ['کیا پہنیں؟', 'ہلکے اور ڈھیلے کپڑے پہنیں جن پر دھاتی بٹن، زپ یا چھپائی نہ ہو۔ ضرورت پڑنے پر آپ کو گاؤن پہننے کے لیے کہا جا سکتا ہے تاکہ تصویر میں کوئی رکاوٹ نہ آئے۔'],
      ['کیا اتاریں؟', 'گلوبند، لاکٹ، بالیاں اور سینے یا گردن پر موجود تمام دھاتی چیزیں اتار دیں۔ اگر بال کندھوں پر آتے ہوں تو انہیں باندھ لیں۔'],
      ['ٹیکنیشن کو ضرور بتائیں', 'اگر آپ حاملہ ہیں یا حمل کا امکان ہے تو ٹیسٹ سے پہلے ٹیکنیشن کو ضرور بتائیں تاکہ اضافی احتیاط کی جا سکے۔ اگر آپ کے جسم میں پیس میکر یا دھاتی امپلانٹ ہے تو اس کی اطلاع بھی دیں۔'],
      ['ٹیسٹ کے دوران', 'آپ ایکسرے پلیٹ کے سامنے کھڑے ہوں گے اور تصویر لیتے وقت چند سیکنڈ کے لیے سانس روکنے کو کہا جائے گا۔ یہ ٹیسٹ بالکل بے درد ہے اور تقریباً پانچ منٹ میں مکمل ہو جاتا ہے۔'],
      ['رپورٹ کب ملے گی؟', 'صادق ڈیجیٹل ایکسرے کلینک میں آپ کی ڈیجیٹل فلم اور رپورٹ اسی دن تیار کر دی جاتی ہے تاکہ آپ جلد اپنے ڈاکٹر کو دکھا سکیں۔ اگر آپ کے پاس ڈاکٹر کی پرچی (سلپ) ہے تو وہ ساتھ لائیں۔'],
      ['کلینک کا پتہ اور اوقات', 'صادق ڈیجیٹل ایکسرے کلینک، اشفاق پلازہ، پرانے ایم سی بی کے سامنے، مین بازار، مین مالاکنڈ روڈ، تخت بھائی۔ اوقات: پیر تا ہفتہ، دوپہر 2 بجے سے شام 7 بجے تک۔ رابطہ: +92 300 5720551 (کال یا واٹس ایپ)۔'],
    ],
  },
];

export const areas = [
  {
    slug: 'mardan', name: 'Mardan',
    description: 'Looking for an X-ray clinic near Mardan? Sadiq Digital X-Ray Clinic in Takht Bhai offers digital chest, bone, spine and joint X-ray with same-day reports, minutes from Mardan on Main Malakand Road.',
    intro: 'Patients from Mardan city and nearby areas come to Sadiq Digital X-Ray Clinic in Takht Bhai for clear digital X-rays without long waits.',
    points: ['Easy to reach on Main Malakand Road, Ashfaq Plaza, opposite Old MCB', 'Digital chest, skull, bone, backbone and joint X-ray', 'Same-day films and reports you can share with your doctor', 'Walk in Mon-Sat, 2:00 PM to 7:00 PM, or WhatsApp first to save time'],
  },
  {
    slug: 'sheikh-maltoon', name: 'Sheikh Maltoon',
    description: 'X-ray services for Sheikh Maltoon residents: digital chest, bone, spine and joint X-ray at Sadiq Digital X-Ray Clinic, Takht Bhai, with same-day reports and 20+ years of experience.',
    intro: 'If you live in Sheikh Maltoon and need an X-ray, Sadiq Digital X-Ray Clinic in nearby Takht Bhai is a short trip on Main Malakand Road.',
    points: ['Low-dose digital imaging for adults and children', 'Chest X-ray for cough and fever, bone X-ray for fractures', 'Careful positioning for sharp, clear images', 'Call or WhatsApp +92 300 5720551 before you come'],
  },
  {
    slug: 'jamal-garhi', name: 'Jamal Garhi',
    description: 'Digital X-ray for Jamal Garhi and surrounding villages at Sadiq Digital X-Ray Clinic, Takht Bhai: chest, bone, spine, skull and joint X-ray with quick, same-day reports.',
    intro: 'People from Jamal Garhi and the surrounding villages trust Sadiq Digital X-Ray Clinic in Takht Bhai for fast, accurate X-rays.',
    points: ['20+ years of X-ray experience by Aslat Khan', 'Digital films ready the same day', 'Open Monday to Saturday, 2:00 PM to 7:00 PM', 'Bring your doctor slip if you have one'],
  },
];
