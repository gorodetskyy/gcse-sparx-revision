import type { Unit } from '../../../types/quiz'

export const unit1_2: Unit = {
  id: 'ict-u1.2',
  code: '1.2',
  title: 'How data and information is used and transferred',
  description:
    'Data quality, encoding, compression, validation vs verification, network architecture, protocols, and wireless/wired connectivity.',
  topics: [
    // =========================================================================
    // 1.2.1 Why data must be fit for purpose
    // =========================================================================
    {
      id: 'ict-1.2.1',
      code: '1.2.1',
      title: 'Why data must be fit for purpose',
      knowledgeCard: {
        summary:
          'Raw facts (data) gain meaning through context (information) and guide informed decisions (knowledge). Poor input causes GIGO (Garbage In, Garbage Out). High-quality data must be clear, accessible, consistent, complete, accurate, timely, relevant, and cost-effective. Encoding and compression optimise storage and transfer.',
        keyTerms: [
          {
            term: 'Data vs Information vs Knowledge',
            definition:
              'Data = raw unprocessed facts/figures (e.g. "39.4"). Information = data processed with context/meaning (e.g. "Patient temperature is 39.4 °C"). Knowledge = applying rules/experience to information to decide action (e.g. "39.4 °C is a high fever, administer treatment immediately").',
          },
          {
            term: 'GIGO (Garbage In, Garbage Out)',
            definition:
              'If inaccurate, incomplete, or flawed data is entered into a computer system, the resulting outputs and decisions will also be unreliable or wrong.',
          },
          {
            term: 'Quality of Data (8 Factors)',
            definition:
              'Clarity, Accessibility, Consistency, Completeness, Accuracy, Timeliness (up to date), Relevance, and Cost (value must outweigh collection cost).',
          },
          {
            term: 'Encoding Data',
            definition:
              'Shortening repetitive text values into standardised codes (e.g. "M"/"F", "GBP", "UK", "S/M/L"). Pros: saves storage, speeds up typing, simplifies validation and searching. Cons: coarsening of detail (loss of precision), codes may be misunderstood without a lookup key.',
          },
          {
            term: 'File Properties & Metadata',
            definition:
              'Data about a file rather than its main content: file name, extension/type (.jpg, .png, .csv, .mp4, .wav), file size, author, creation/modified date, image resolution, GPS EXIF location, or audio bitrate.',
          },
          {
            term: 'Lossy vs Lossless Compression & RLE',
            definition:
              'Lossy permanently discards subtle detail to achieve tiny file sizes (irreversible; e.g. JPEG, MP3, MP4). Lossless shrinks files without losing a single bit so the exact original can be restored (reversible; e.g. PNG, ZIP, FLAC, Run-Length Encoding [RLE] storing runs like 5A3B).',
          },
        ],
        examTips: [
          'Never compress executable programs, spreadsheets, or legal text contracts with lossy compression—losing even one byte corrupts them; always choose lossless.',
          'When explaining Data → Information → Knowledge, always give a concrete chain using the exact same example across all three stages.',
          'For encoding pros/cons, "coarsening of detail" (e.g., grouping exact customer ages into bands "18–25") is a classic high-mark WJEC point.',
        ],
      },
      questions: [
        {
          id: 'ICT-1.2.1-Q01',
          type: 'matching',
          difficulty: 'foundation',
          scenario:
            'A hospital ward records readings from a digital thermometer on a patient’s chart.',
          prompt:
            'Match each stage of the Data → Information → Knowledge hierarchy (plus GIGO) to the correct example.',
          pairs: [
            {
              id: 'p1',
              left: 'Data',
              right: 'The raw unprocessed number "39.8" with no units or context',
            },
            {
              id: 'p2',
              left: 'Information',
              right:
                '"Patient Ward 4B has a body temperature of 39.8 °C at 14:10"',
            },
            {
              id: 'p3',
              left: 'Knowledge',
              right:
                'Recognising that 39.8 °C exceeds the 38 °C fever threshold and alerting a doctor immediately',
            },
            {
              id: 'p4',
              left: 'GIGO',
              right:
                'A broken sensor inputs 3.98 °C, causing the triage app to mark a feverish patient as healthy',
            },
          ],
          hint: 'Data has zero context, Information adds labels/units, Knowledge applies rules/judgement to act.',
          explanation:
            'Data is raw figures, Information adds context/structure, Knowledge applies rules to make decisions, and GIGO occurs when bad input produces faulty output.',
          marks: 4,
        },
        {
          id: 'ICT-1.2.1-Q02',
          type: 'mcq',
          difficulty: 'foundation',
          scenario:
            'A national clothing chain encodes garment sizes as `XS`, `S`, `M`, `L`, `XL` and countries as `UK`, `FR`, `DE` in its warehouse database.',
          prompt:
            'Which of the following is a genuine DISADVANTAGE of encoding data like this?',
          options: [
            'Coarsening of detail and risk of staff misinterpreting unfamiliar codes without a lookup key',
            'Encoded records always take up more disk storage space than full text descriptions',
            'Encoded fields cannot be sorted or queried by a database',
            'Encoding makes typing data slower at the checkout',
          ],
          correctIndex: 0,
          hint: 'Encoding saves space and speeds up entry, so look for the drawback related to precision and readability.',
          explanation:
            'Encoding saves storage and speeds up entry/searching, but can coarsen precision (e.g. exact chest sizes lost into "M") and confuse staff if codes are not obvious.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.1-Q03',
          type: 'categorise',
          difficulty: 'core',
          prompt:
            'Sort each compression format or characteristic into Lossy Compression or Lossless Compression.',
          categories: [
            {
              id: 'lossy',
              label: 'Lossy Compression',
              description: 'Irreversible — discards minor detail',
            },
            {
              id: 'lossless',
              label: 'Lossless Compression',
              description: 'Reversible — exact original restored',
            },
          ],
          items: [
            { id: 'i1', text: 'JPEG photos and MP3 music streams', categoryId: 'lossy' },
            { id: 'i2', text: 'Permanently removes data humans barely notice', categoryId: 'lossy' },
            { id: 'i3', text: 'Run-Length Encoding (RLE) e.g. AAAAABBB → 5A3B', categoryId: 'lossless' },
            { id: 'i4', text: 'ZIP archives, PNG icons, and medical scan records', categoryId: 'lossless' },
            { id: 'i5', text: 'Essential for text documents and program code', categoryId: 'lossless' },
            { id: 'i6', text: 'Achieves smallest file sizes for fast video streaming', categoryId: 'lossy' },
          ],
          hint: 'Lossy permanently strips subtle perceptual detail for smaller multimedia files; lossless restores every bit identically.',
          explanation:
            'JPEG/MP3/streaming video use lossy compression for maximum shrinkage; RLE, ZIP, PNG, text, and clinical data require lossless compression so zero accuracy is lost.',
          marks: 3,
        },
        {
          id: 'ICT-1.2.1-Q04',
          type: 'fill-blanks',
          difficulty: 'core',
          prompt:
            'Complete the explanation of Run-Length Encoding (RLE) and metadata.',
          segments: [
            'Run-Length Encoding is a ',
            ' compression technique that replaces repeated consecutive characters—such as `WWWWBBBBB`—with a count and single value (`4W5B`), allowing exact reconstruction. Separately, hidden file details such as author name, camera model, date taken, and GPS coordinates are called ',
            '.',
          ],
          answers: ['lossless', 'metadata'],
          wordBank: [
            'lossless',
            'metadata',
            'lossy',
            'encryption',
            'validation',
          ],
          hint: 'RLE lets you rebuild `WWWWBBBBB` identically from `4W5B`; "data about data" is a key term.',
          explanation:
            'RLE is lossless because the exact sequence is recoverable. Metadata ("data about data") stores file properties such as resolution, author, timestamps, and EXIF GPS tags.',
          marks: 2,
        },
        {
          id: 'ICT-1.2.1-Q05',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A restaurant chain reviews customer allergen tables printed two years ago, even though six dishes have changed recipes since then.',
          prompt:
            'Which data-quality criterion has most clearly been breached here?',
          options: [
            'Metadata resolution',
            'File compression ratio',
            'Encoding compactness',
            'Timeliness (up-to-date data)',
          ],
          correctIndex: 3,
          hint: 'The recipes changed, making the two-year-old table dangerously out of date.',
          explanation:
            'Timely data must be sufficiently up to date for its purpose. Outdated allergen data risks serious harm to customers.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.1-Q06',
          type: 'multi-select',
          difficulty: 'core',
          scenario:
            'A local supermarket migrates its supplier invoices and loyalty records from paper filing cabinets to a digital ICT database.',
          prompt:
            'Select ALL THREE genuine advantages of storing data using ICT systems instead of paper files.',
          options: [
            'Far less physical office space required and automated off-site backups can be scheduled',
            'Digital records are completely immune to power cuts, malware, or hacking',
            'Staff never need any ICT training or security policies',
            'Rapid searching, sorting, and filtering of thousands of records in seconds',
            'Multiple authorised staff can access and share updated records simultaneously',
          ],
          correctIndices: [0, 3, 4],
          hint: 'ICT brings huge speed, space, backup, and sharing gains—but still faces cyber, power, and training risks.',
          explanation:
            'ICT storage enables fast queries, minimal physical space, scheduled backups, and multi-user access, though organisations must manage cybersecurity, hardware failure, and training costs.',
          marks: 2,
        },
        {
          id: 'ICT-1.2.1-Q07',
          type: 'matching',
          difficulty: 'core',
          prompt:
            'Match each common file extension to its primary file type and typical usage.',
          pairs: [
            {
              id: 'f1',
              left: '.csv',
              right:
                'Plain-text comma-separated tabular data easily exchanged between spreadsheets and databases',
            },
            {
              id: 'f2',
              left: '.png',
              right:
                'Lossless bitmap image format supporting crisp graphics and transparent backgrounds',
            },
            {
              id: 'f3',
              left: '.mp4',
              right:
                'Compressed digital video container combining video, audio, and optional subtitles',
            },
            {
              id: 'f4',
              left: '.wav',
              right:
                'Uncompressed high-fidelity audio file with very large file size used in studio editing',
            },
          ],
          hint: 'CSV = Comma-Separated Values; PNG supports transparency losslessly; WAV is studio-grade uncompressed audio.',
          explanation:
            'Choosing the right file format balances quality, compatibility, and file size across text/tabular (.csv), image (.png/.jpg), video (.mp4), and audio (.wav/.mp3) workflows.',
          marks: 4,
        },
        {
          id: 'ICT-1.2.1-Q08',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A school’s attendance report records some dates as `14/03/2026`, others as `March 14`, and some classes as `10A` while others write `Year Ten A`, causing automated summary charts to break.',
          prompt:
            'Which quality-of-data principle is failing in this spreadsheet?',
          options: [
            'Portability',
            'Accessibility',
            'Consistency',
            'Cost-effectiveness',
          ],
          correctIndex: 2,
          hint: 'Different staff are entering the same types of values in mismatched formats.',
          explanation:
            'Consistent data follows uniform formatting and naming rules across every record so automated queries and charts aggregate accurately.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.1-Q09',
          type: 'multi-select',
          difficulty: 'core',
          scenario:
            'A photographer sends raw client portraits from a smartphone to a graphic designer.',
          prompt:
            'Select ALL THREE examples of file properties / metadata embedded inside an image file.',
          options: [
            'Image dimensions/resolution in pixels and colour depth',
            'The customer’s favourite restaurant menu',
            'GPS latitude/longitude location and camera model (EXIF)',
            'The physical weight of the photographer’s laptop',
            'Date and time the photograph was captured',
          ],
          correctIndices: [0, 2, 4],
          hint: 'Metadata describes technical and contextual properties of the digital file itself.',
          explanation:
            'Image files embed metadata including pixel resolution, file size, creation timestamp, camera settings, and optional GPS coordinates (which also raises privacy considerations if shared online).',
          marks: 2,
        },
        {
          id: 'ICT-1.2.1-Q10',
          type: 'mcq',
          difficulty: 'exam-challenge',
          scenario:
            'A bank decides NOT to buy an expensive satellite-tracking dataset costing £250,000 just to estimate whether one small village branch needs two extra brochures per week.',
          prompt:
            'Which data quality factor is the bank applying in rejecting this dataset?',
          options: [
            'Clarity',
            'Cost (the cost of collecting/acquiring data must not exceed its business value)',
            'Completeness',
            'Run-Length Encoding',
          ],
          correctIndex: 1,
          hint: 'Spending £250,000 for tiny value fails a basic business test.',
          explanation:
            'Data is only fit for purpose if the value of the resulting decision justifies the cost of gathering, cleaning, and maintaining it.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.1-Q11',
          type: 'short-answer',
          difficulty: 'exam-challenge',
          scenario:
            'A small online craft shop uploads 200 product photos to its website storefront, while also archiving its annual accounting spreadsheets and customer invoices in a zip folder.',
          prompt:
            'Recommend the most suitable type of compression (lossy or lossless) for BOTH the website product photos AND the accounting spreadsheets, justifying each choice clearly. (4 marks)',
          placeholder:
            'State lossy vs lossless for website product photos with reason, then state lossy vs lossless for accounting spreadsheets with reason...',
          modelAnswer:
            'For the website product photos, use lossy compression (e.g., JPEG/WebP): it permanently removes imperceptible colour detail to dramatically reduce file sizes, making the shop’s webpages load much faster for customers while still looking sharp. For the accounting spreadsheets and invoices, use lossless compression (e.g., ZIP): every single digit and formula must be restored identically when decompressed, because losing even one bit would corrupt financial figures or render the spreadsheet unreadable.',
          markScheme: [
            {
              id: 'ms1',
              point: 'Recommends LOSSY compression (e.g., JPEG/WebP) for the website product photos',
              keywords: ['lossy', 'jpeg', 'jpg', 'webp'],
              marks: 1,
            },
            {
              id: 'ms2',
              point:
                'Justifies lossy photos: much smaller file sizes / faster webpage loading / uses less bandwidth while slight quality drop is barely noticeable',
              keywords: ['smaller', 'faster', 'load', 'bandwidth', 'barely', 'notice', 'storage'],
              marks: 1,
            },
            {
              id: 'ms3',
              point: 'Recommends LOSSLESS compression (e.g., ZIP) for the accounting spreadsheets/invoices',
              keywords: ['lossless', 'zip'],
              marks: 1,
            },
            {
              id: 'ms4',
              point:
                'Justifies lossless spreadsheets: reversible / exact original data restored with zero data loss so figures/formulas are not corrupted',
              keywords: ['exact', 'original', 'revers', 'corrupt', 'no data', 'accurate', 'formula', 'every'],
              marks: 1,
            },
          ],
          hint: 'Match lossy to web photos (fast page load, tiny size) and lossless to financial spreadsheets (must be 100% reversible with zero corruption).',
          explanation:
            'Web images tolerate tiny imperceptible lossy reductions for fast loading, whereas spreadsheets and documents strictly demand lossless compression to preserve exact accuracy.',
          marks: 4,
        },
      ],
    },

    // =========================================================================
    // 1.2.2 How input data is checked for errors
    // =========================================================================
    {
      id: 'ict-1.2.2',
      code: '1.2.2',
      title: 'How input data is checked for errors',
      knowledgeCard: {
        summary:
          'Errors can enter systems during input, transcription, processing, or transmission. Organisations combine automated Validation (checking data is reasonable/sensible against rules — NOT accuracy!) with Verification (checking data accurately matches its original source or authentic user).',
        keyTerms: [
          {
            term: 'Sources of Error',
            definition:
              'General input error (wrong key/misclick), Transcription error (copying incorrectly from paper to screen, e.g. 17 typed as 71), Processing error (wrong formula/bug in software), Transmission error (data corrupted by noise/interference while travelling over a network).',
          },
          {
            term: 'Validation (Reasonable, NOT Accurate)',
            definition:
              'Automated computer check that entered data is sensible and conforms to defined rules. Crucially, validation CANNOT guarantee accuracy (e.g., typing age "24" instead of "42" passes a range check of 18–65).',
          },
          {
            term: 'Six Validation Checks',
            definition:
              'Range check (within min/max bounds), Type check (correct data type e.g. integer/date), Length check (character count), Format/Input mask check (fixed pattern like LLNN NLL postcode), Presence check (field cannot be left blank), Lookup check (must match an approved list/table).',
          },
          {
            term: 'Verification (Checks Accuracy)',
            definition:
              'Checking that entered data accurately matches the source or confirms genuine identity: Manual proofreading (visual check), Double entry (typing data twice, e.g. email/password confirmation), CAPTCHA (human vs bot check), Two-Factor Authentication (2FA), and Memorable information.',
          },
          {
            term: 'Data Capture Methods',
            definition:
              'Online forms, paper forms (with OCR/OMR), barcode/QR/RFID scanning, sensors, NFC/chip-and-PIN readers, and voice capture—automated capture sharply cuts human transcription errors.',
          },
        ],
        examTips: [
          'EXAMINER FAVOURITE: Never say "validation checks that data is accurate or correct"! Always write "validation checks that data is reasonable, sensible, and follows rules; verification checks accuracy".',
          'Know exact validation examples: Postcode `CF10 3AT` = Format check; Mandatory email = Presence check; Exam score 0–100 = Range check; 11-digit UK phone number = Length check; Dropdown country list = Lookup check.',
          'Typing a new password twice when registering is Double Entry Verification—NOT validation.',
        ],
      },
      questions: [
        {
          id: 'ICT-1.2.2-Q01',
          type: 'mcq',
          difficulty: 'foundation',
          scenario:
            'A student meant to enter their friend’s age as `16` into a youth club registration form (range rule: `11` to `18`), but accidentally typed `15`. The system accepted the entry.',
          prompt:
            'Why did the validation range check fail to spot this mistake?',
          options: [
            'Because validation only checks whether data is reasonable and within rules—not whether it is factually accurate',
            'Because range checks only work on letters, not numbers',
            'Because `15` is outside the range `11` to `18`',
            'Because validation only runs after a file is printed',
          ],
          correctIndex: 0,
          hint: 'Is `15` a reasonable value between `11` and `18`? Does a computer know your friend’s real birthday?',
          explanation:
            'Validation checks that input is reasonable/appropriate (`15` fits 11–18), NOT that it is factually accurate. Catching a mistyped valid number requires verification (such as proofreading or double entry).',
          marks: 1,
        },
        {
          id: 'ICT-1.2.2-Q02',
          type: 'matching',
          difficulty: 'core',
          scenario:
            'A GP surgery builds an online patient registration form with automated validation rules.',
          prompt:
            'Match each validation check to the exact form rule it enforces.',
          pairs: [
            {
              id: 'v1',
              left: 'Format check',
              right:
                'Ensures a UK postcode follows the pattern of letters and numbers such as `SA1 4PQ`',
            },
            {
              id: 'v2',
              left: 'Presence check',
              right:
                'Prevents the patient from submitting the form if the mandatory Surname box is blank',
            },
            {
              id: 'v3',
              left: 'Range check',
              right:
                'Requires an entered appointment hour to be between 08:00 and 18:00',
            },
            {
              id: 'v4',
              left: 'Lookup check',
              right:
                'Restricts the Title field to pre-approved values (`Mr`, `Mrs`, `Ms`, `Mx`, `Dr`) from a list',
            },
          ],
          hint: 'Presence = cannot be empty; Format = specific character pattern; Lookup = predefined list.',
          explanation:
            'Format checks enforce patterns (like postcodes/dates), presence checks block empty required fields, range checks bound numeric/date limits, and lookup checks match against an approved table/list.',
          marks: 4,
        },
        {
          id: 'ICT-1.2.2-Q03',
          type: 'categorise',
          difficulty: 'core',
          prompt:
            'Sort each error-checking technique into Validation (checks reasonableness) or Verification (checks accuracy / identity).',
          categories: [
            { id: 'val', label: 'Validation', description: 'Automated rules checking sensibility' },
            { id: 'ver', label: 'Verification', description: 'Confirming accuracy against source / user' },
          ],
          items: [
            { id: 'i1', text: 'Length check (exactly 10 digits for NHS number)', categoryId: 'val' },
            { id: 'i2', text: 'Type check (must be numeric integer only)', categoryId: 'val' },
            { id: 'i3', text: 'Lookup table check for valid product codes', categoryId: 'val' },
            { id: 'i4', text: 'Double entry (entering email or password twice)', categoryId: 'ver' },
            { id: 'i5', text: 'Manual proofreading against the original paper form', categoryId: 'ver' },
            { id: 'i6', text: 'Two-Factor Authentication (2FA) & CAPTCHA', categoryId: 'ver' },
          ],
          hint: 'Remember: double entry, proofreading, 2FA, CAPTCHA, and memorable information are all verification methods.',
          explanation:
            'Length, type, lookup, range, presence, and format are automated validation checks; double entry, proofreading, 2FA, CAPTCHA, and memorable information are verification methods.',
          marks: 3,
        },
        {
          id: 'ICT-1.2.2-Q04',
          type: 'matching',
          difficulty: 'core',
          prompt:
            'Match each source of data error to the realistic workplace mistake that demonstrates it.',
          pairs: [
            {
              id: 'e1',
              left: 'Transcription error',
              right:
                'A clerk copying a handwritten delivery slip accidentally types order `4891` as `4981`',
            },
            {
              id: 'e2',
              left: 'Processing error',
              right:
                'A spreadsheet payroll sheet uses `=B2+C2` instead of `=B2*C2`, miscalculating every staff wage',
            },
            {
              id: 'e3',
              left: 'Transmission error',
              right:
                'Electromagnetic interference flips bits in a file sent over a damaged network cable',
            },
            {
              id: 'e4',
              left: 'General input error',
              right:
                'A shopper accidentally clicks quantity `5` instead of `1` on an online checkout dropdown',
            },
          ],
          hint: 'Transcription = copying from a source; Processing = faulty formula/code; Transmission = corrupted in transit.',
          explanation:
            'Understanding the four error sources (input, transcription, processing, transmission) lets organisations deploy targeted controls like barcode scanners, software testing, and checksums.',
          marks: 4,
        },
        {
          id: 'ICT-1.2.2-Q05',
          type: 'fill-blanks',
          difficulty: 'core',
          scenario:
            'An online bank requires customers to verify both their identity and newly created login details.',
          prompt:
            'Complete the sentences explaining verification methods.',
          segments: [
            'Asking a new customer to enter their chosen password twice is an example of ',
            ' verification, which prevents typos from locking them out. Sending a one-time 6-digit SMS or authenticator code alongside a password is ',
            ', while asking the user to tick traffic-light tiles to block automated scripts is a ',
            '.',
          ],
          answers: ['double entry', '2FA', 'CAPTCHA'],
          wordBank: [
            'double entry',
            '2FA',
            'CAPTCHA',
            'range check',
            'format check',
            'lookup check',
          ],
          hint: 'Match typing twice, two-factor login codes, and human-vs-bot visual puzzles.',
          explanation:
            'Double entry catches typing errors when setting passwords/emails, 2FA verifies identity using two independent factors, and CAPTCHA verifies the user is a real human rather than an automated bot.',
          marks: 3,
        },
        {
          id: 'ICT-1.2.2-Q06',
          type: 'mcq',
          difficulty: 'foundation',
          scenario:
            'A school library database sets a rule that every borrower’s 6-character membership code must be exactly 6 characters long—rejecting `LIB12` and `LIB1234`.',
          prompt: 'Which validation check is enforcing this rule?',
          options: [
            'Type check',
            'Double entry verification',
            'Range check',
            'Length check',
          ],
          correctIndex: 3,
          hint: 'It counts the exact number of characters entered.',
          explanation:
            'A length check validates that a string contains an acceptable minimum, maximum, or exact number of characters.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.2-Q07',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A supermarket checkout stops cashiers from manually keying 13-digit product numbers and instead scans every item with a laser barcode scanner.',
          prompt:
            'What is the main data-quality advantage of switching from manual entry to barcode data capture?',
          options: [
            'It guarantees the supermarket’s electricity bill drops to zero',
            'It replaces the need for a stock database entirely',
            'It drastically reduces human transcription errors while speeding up checkout data capture',
            'It checks whether the customer has enough money in their bank account',
          ],
          correctIndex: 2,
          hint: 'Automated optical capture removes manual typing from paper/packaging.',
          explanation:
            'Automated data capture (barcodes, QR codes, RFID, OMR) virtually eliminates human transcription errors and captures stock codes far faster than manual typing.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.2-Q08',
          type: 'multi-select',
          difficulty: 'core',
          scenario:
            'A bank telephone and web portal asks returning customers to confirm the 2nd, 4th, and 6th characters of a secret word alongside their login details.',
          prompt:
            'Select ALL THREE genuine verification methods used to protect accuracy or identity during data entry and login.',
          options: [
            'Presence check on a mandatory text box',
            'Memorable information (selected characters of a secret phrase/word)',
            'Manual proofreading / visual verification of a confirmation screen before submitting an order',
            'Double entry of an account number or email address',
            'Type check rejecting letters in a price field',
          ],
          correctIndices: [1, 2, 3],
          hint: 'Exclude the two automated validation rules (presence and type checks).',
          explanation:
            'Memorable information, visual proofreading, and double entry are verification methods; presence and type checks are automated validation checks.',
          marks: 2,
        },
        {
          id: 'ICT-1.2.2-Q09',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A customer tries to enter `"twenty"` into the `Quantity` box of a farm-shop online order form and immediately sees `"Please enter whole numbers only"`.',
          prompt: 'Which validation check triggered this error message?',
          options: [
            'Lookup check',
            'Type check',
            'Presence check',
            'Format check',
          ],
          correctIndex: 1,
          hint: 'The user entered text characters where a numeric integer data type was required.',
          explanation:
            'A type check ensures the entered characters match the required data type (e.g., integer, decimal, date, Boolean) rather than invalid text.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.2-Q10',
          type: 'mcq',
          difficulty: 'exam-challenge',
          scenario:
            'A concert ticket website adds a CAPTCHA puzzle on its checkout page before allowing seat reservations.',
          prompt:
            'What is the primary purpose of CAPTCHA verification on this booking website?',
          options: [
            'To verify that the user is a real human rather than automated bot software bulk-buying tickets',
            'To double-check the spelling of the customer’s street address',
            'To compress ticket PDFs using lossless compression',
            'To check that the user’s postcode follows a valid UK format',
          ],
          correctIndex: 0,
          hint: 'Think of automated scalper bots trying to buy every ticket in milliseconds.',
          explanation:
            'CAPTCHA ("Completely Automated Public Turing test to tell Computers and Humans Apart") verifies human interaction to block automated bots from scraping, spamming, or scalping tickets.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.2-Q11',
          type: 'short-answer',
          difficulty: 'exam-challenge',
          scenario:
            'A local veterinary clinic asks new pet owners to complete an online registration form capturing: Owner Email, Pet Date of Birth, Pet Species (Dog/Cat/Rabbit/Other), and Emergency Phone Number (11 digits).',
          prompt:
            'Explain the difference between validation and verification (2 marks), then recommend TWO specific validation checks for fields on this vet clinic form and explain what each check prevents (2 marks). (4 marks)',
          placeholder:
            'First contrast validation vs verification clearly, then name two specific validation checks linked to two fields from the vet form...',
          modelAnswer:
            'Validation is an automated computer check that ensures entered data is reasonable and conforms to defined rules (it cannot check factual accuracy), whereas verification checks that entered data accurately matches the original source (e.g., via double entry or visual proofreading). On the vet form: (1) A Lookup check on Pet Species restricts choices to Dog/Cat/Rabbit/Other, preventing spelling mistakes or invalid entries; (2) A Length check (or Type check) on Emergency Phone Number ensures exactly 11 digits are entered, preventing incomplete or unusable phone numbers (a Presence check on Email or Format check on Date of Birth/Email is equally valid).',
          markScheme: [
            {
              id: 'ms1',
              point:
                'Defines validation: automated check that data is reasonable/sensible/follows rules (explicitly does NOT prove accuracy)',
              keywords: ['reasonable', 'sensible', 'rules', 'automated', 'not accura'],
              marks: 1,
            },
            {
              id: 'ms2',
              point:
                'Defines verification: confirms data accurately matches the original source / user input (e.g. proofreading or double entry)',
              keywords: ['accura', 'matches', 'source', 'double entry', 'proofread', 'correct'],
              marks: 1,
            },
            {
              id: 'ms3',
              point:
                'First specific validation check linked to a named vet form field (e.g., Lookup on Pet Species, Length/Type on 11-digit Phone, Format/Presence on Email or DOB)',
              keywords: ['lookup', 'length', 'type', 'format', 'presence', 'range'],
              marks: 1,
            },
            {
              id: 'ms4',
              point:
                'Second distinct validation check linked to a different vet form field with clear explanation of the error prevented',
              keywords: ['phone', 'species', 'email', 'date', 'blank', '11', 'prevent', 'invalid'],
              marks: 1,
            },
          ],
          hint: 'State the exact WJEC contrast (reasonable vs accurate), then match two different validation checks (e.g. Lookup, Length, Format, Presence) directly to fields in the vet scenario.',
          explanation:
            'Strong answers cleanly separate validation (rules/reasonableness) from verification (accuracy) and apply named checks directly to fields mentioned in the scenario.',
          marks: 4,
        },
      ],
    },

    // =========================================================================
    // 1.2.3 How data transfers over different types of network
    // =========================================================================
    {
      id: 'ict-1.2.3',
      code: '1.2.3',
      title: 'How data transfers over different types of network',
      knowledgeCard: {
        summary:
          'Networks connect devices to share data and resources across local (LAN) or wide (WAN) geographic areas using Client-Server or Peer-to-Peer models. Data moves as discrete packets guided by hardware (routers, switches, NICs, WAPs), addresses (MAC vs IP), topologies (Star, Ring, Bus, Mesh), and standard protocols (TCP/IP, HTTP/HTTPS, SMTP, IMAP/POP3, DNS).',
        keyTerms: [
          {
            term: 'LAN vs WAN',
            definition:
              'LAN (Local Area Network) covers a single site/building using privately owned cabling/Wi-Fi. WAN (Wide Area Network) spans large geographic distances (cities/countries) using leased telecom infrastructure (the Internet is the largest WAN).',
          },
          {
            term: 'Client-Server vs Peer-to-Peer (P2P)',
            definition:
              'Client-Server uses a central server managing logins, security, shared files, and backups (scalable, costly, server single point of failure). P2P connects equal devices directly with no central server (cheap, easy setup, weaker centralised security/backups).',
          },
          {
            term: 'Network Hardware',
            definition:
              'NIC (connects device to network), Switch (intelligently forwards frames to specific MAC port), Hub (broadcasts to all ports—collisions), Router (forwards IP packets between different networks/internet), Wireless Access Point (provides Wi-Fi to wired LAN), Modem (modulates/demodulates ISP line signals), Bridge (links two LAN segments), Gateway (connects dissimilar network protocols), Repeater (boosts weak signals).',
          },
          {
            term: 'MAC Address vs IP Address',
            definition:
              'MAC address is a permanent, hardware-burned physical address on a NIC (48-bit hex, e.g. `A4:5E:60:C1:09:2B`) used within a local LAN. IP address is a logical, changeable address assigned by a network/ISP (IPv4/IPv6) used to route packets across networks.',
          },
          {
            term: 'Topologies (Star, Ring, Bus, Mesh)',
            definition:
              'Star: every node connects to a central switch/hub (one cable break affects only 1 node; switch failure downs whole LAN). Bus: all nodes share one backbone cable with terminators at both ends (cheap, backbone break downs all, high collisions). Ring: closed loop with one-way token/signal passing (no collisions, break stops loop). Mesh: nodes interconnect directly/partially (extremely resilient, self-healing, costly/complex cabling).',
          },
          {
            term: 'Protocols & Email (IMAP vs POP3)',
            definition:
              'HTTP/HTTPS (web pages; HTTPS adds TLS encryption), FTP (file transfer), TCP/IP (splits/reassembles packets & routes them), SMTP (sending outgoing email), IMAP (syncs email across multiple devices while keeping copies on server) vs POP3 (downloads mail to one device and usually deletes from server).',
          },
          {
            term: 'Packet Switching, DNS & Internet/Intranet/Extranet',
            definition:
              'Packet switching splits files into numbered packets (header + payload + trailer) routed independently via fastest paths and reassembled at destination (packet sniffing intercepts unencrypted traffic). DNS resolves human domain names into IP addresses. Intranet = private internal network; Extranet = controlled external access for trusted partners/suppliers.',
          },
        ],
        examTips: [
          'SPOTTING TOPOLOGY DIAGRAM ERRORS: In Bus diagrams, check for missing terminators at both ends; in Ring diagrams, check for an unclosed gap or extra central switch; in Star diagrams, check that devices connect to the central switch/hub rather than daisy-chaining.',
          'Remember IMAP vs POP3: IMAP is better for staff checking work email on both phone and laptop because messages stay synced on the mail server.',
          'When comparing Cloud vs In-House Servers, weigh scalability, 24/7 remote access, and no hardware upkeep against ongoing subscription costs, internet dependency, and third-party data security.',
        ],
      },
      questions: [
        {
          id: 'ICT-1.2.3-Q01',
          type: 'matching',
          difficulty: 'foundation',
          scenario:
            'A secondary school upgrades its campus network to improve speed and connect classrooms to the internet.',
          prompt:
            'Match each network hardware device to its exact role on the school network.',
          pairs: [
            {
              id: 'nh1',
              left: 'Switch',
              right:
                'Connects wired classroom PCs on a LAN and intelligently sends frames only to the intended MAC address port',
            },
            {
              id: 'nh2',
              left: 'Router',
              right:
                'Inspects destination IP addresses to forward data packets between the school LAN and the internet',
            },
            {
              id: 'nh3',
              left: 'Wireless Access Point (WAP)',
              right:
                'Allows tablets and laptops to connect over Wi-Fi into the school’s wired LAN',
            },
            {
              id: 'nh4',
              left: 'Repeater',
              right:
                'Amplifies and regenerates a weakening signal across a long corridor cable run',
            },
          ],
          hint: 'Switches route locally by MAC inside a LAN; routers forward by IP between separate networks.',
          explanation:
            'Switches reduce collisions by targeting specific ports via MAC addresses, routers bridge different networks using IP addresses, WAPs provide Wi-Fi access, and repeaters boost attenuated signals.',
          marks: 4,
        },
        {
          id: 'ICT-1.2.3-Q02',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A student inspects a diagram labelled "Bus Network Topology" showing 6 computers attached to one horizontal backbone cable, but one end of the backbone cable is completely open with nothing attached.',
          prompt: 'What critical diagram error is missing from this Bus topology?',
          options: [
            'A closed circular loop returning back to computer 1',
            'A central Wi-Fi router in the middle of the room',
            'A second dedicated NIC inside every monitor',
            'A terminator at the open end of the backbone cable to absorb signals and prevent signal bounce/collisions',
          ],
          correctIndex: 3,
          hint: 'Bus backbones must have special caps at BOTH ends to stop electrical signals bouncing back.',
          explanation:
            'A Bus topology requires a terminator at BOTH ends of the main backbone cable to absorb signals; without them, signals reflect back along the cable causing continuous collisions.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.3-Q03',
          type: 'categorise',
          difficulty: 'core',
          prompt:
            'Sort each network feature into Star Topology, Bus Topology, or Mesh Topology.',
          categories: [
            { id: 'star', label: 'Star Topology', description: 'Central switch/hub hub-and-spoke' },
            { id: 'bus', label: 'Bus Topology', description: 'Shared single backbone cable' },
            { id: 'mesh', label: 'Mesh Topology', description: 'Multiple direct node links' },
          ],
          items: [
            { id: 'i1', text: 'One broken workstation cable only disconnects that single PC', categoryId: 'star' },
            { id: 'i2', text: 'Central switch failure takes down the entire LAN', categoryId: 'star' },
            { id: 'i3', text: 'Cheapest cabling using one shared backbone with two terminators', categoryId: 'bus' },
            { id: 'i4', text: 'Performance degrades sharply with heavy traffic collisions on main cable', categoryId: 'bus' },
            { id: 'i5', text: 'Self-healing multiple routes provide highest resilience with no single point of failure', categoryId: 'mesh' },
            { id: 'i6', text: 'Most expensive/complex to wire in full form due to many interconnections', categoryId: 'mesh' },
          ],
          hint: 'Star hinges on a central switch; Bus shares one terminated backbone; Mesh has redundant multi-path links.',
          explanation:
            'Star isolates single cable faults but depends on its central switch; Bus is cheap but vulnerable to backbone breaks and collisions; Mesh offers unmatched redundancy at higher cost.',
          marks: 3,
        },
        {
          id: 'ICT-1.2.3-Q04',
          type: 'matching',
          difficulty: 'core',
          prompt:
            'Match each network protocol to its exact function in internet communications.',
          pairs: [
            {
              id: 'pr1',
              left: 'HTTPS',
              right:
                'Requests and transfers web pages securely using TLS/SSL encryption',
            },
            {
              id: 'pr2',
              left: 'SMTP',
              right:
                'Sends outgoing email messages from a client to a mail server and between mail servers',
            },
            {
              id: 'pr3',
              left: 'IMAP',
              right:
                'Retrieves and synchronises emails across multiple devices while retaining copies on the mail server',
            },
            {
              id: 'pr4',
              left: 'TCP/IP',
              right:
                'Splits data into numbered packets, routes them across networks, and reassembles them in order',
            },
          ],
          hint: 'SMTP = Sending Mail; IMAP = multi-device synced inbox; HTTPS = secure web; TCP/IP = packet transport.',
          explanation:
            'Standard protocols allow devices from any manufacturer to communicate reliably: HTTPS encrypts web browsing, SMTP sends mail, IMAP syncs mail across devices, and TCP/IP manages packet switching.',
          marks: 4,
        },
        {
          id: 'ICT-1.2.3-Q05',
          type: 'fill-blanks',
          difficulty: 'core',
          scenario:
            'A shopper types `www.welshcrafts.co.uk` into their browser to place an order.',
          prompt:
            'Complete the sequence explaining DNS resolution and packet switching.',
          segments: [
            'First, the browser queries a ',
            ' server to translate the human-readable domain name into the web server’s numeric ',
            ' address. Next, ',
            ' splits the webpage into numbered packets containing headers and payloads, which routers forward independently across the fastest available routes to be reassembled at the browser.',
          ],
          answers: ['DNS', 'IP', 'packet switching'],
          wordBank: [
            'DNS',
            'IP',
            'packet switching',
            'MAC',
            'POP3',
            'packet sniffing',
          ],
          hint: 'Think of the Internet’s phonebook (Domain Name System), logical routable addresses, and how files are split into chunks.',
          explanation:
            'DNS converts domain names into IP addresses so routers can locate the host; packet switching then transmits numbered packets independently and reassembles them accurately.',
          marks: 3,
        },
        {
          id: 'ICT-1.2.3-Q06',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A sales manager checks work emails on her smartphone while commuting, her tablet at client meetings, and her office desktop PC—needing read/sent folders to stay identical on all three devices.',
          prompt:
            'Should her email app use IMAP or POP3, and why?',
          options: [
            'POP3, because it deletes emails from the server after downloading them to one device',
            'FTP, because FTP automatically converts emails to PDFs',
            'IMAP, because it keeps messages stored and synchronised on the mail server across all devices',
            'SMTP, because SMTP downloads incoming emails to folders',
          ],
          correctIndex: 2,
          hint: 'POP3 traditionally downloads to a single device; IMAP syncs live with the server.',
          explanation:
            'IMAP retains and synchronises emails and folder states on the mail server across phones, tablets, and desktops, whereas POP3 downloads mail to one device (often removing the server copy).',
          marks: 1,
        },
        {
          id: 'ICT-1.2.3-Q07',
          type: 'categorise',
          difficulty: 'core',
          prompt:
            'Sort each attribute into MAC Address or IP Address.',
          categories: [
            { id: 'mac', label: 'MAC Address', description: 'Physical hardware identifier' },
            { id: 'ip', label: 'IP Address', description: 'Logical network address' },
          ],
          items: [
            { id: 'i1', text: 'Permanently burned into a Network Interface Card at manufacture', categoryId: 'mac' },
            { id: 'i2', text: 'Written as 6 pairs of hexadecimal digits (e.g. 00:1A:2B:3C:4D:5E)', categoryId: 'mac' },
            { id: 'i3', text: 'Used by local LAN switches to deliver frames to the exact port', categoryId: 'mac' },
            { id: 'i4', text: 'Assigned dynamically or statically by a router/ISP and changes when moving networks', categoryId: 'ip' },
            { id: 'i5', text: 'Available in IPv4 (e.g. 192.168.1.24) and IPv6 formats', categoryId: 'ip' },
            { id: 'i6', text: 'Used by routers to route packets across the global internet (WAN)', categoryId: 'ip' },
          ],
          hint: 'MAC = fixed physical NIC identity on a LAN; IP = changeable logical address for routing across networks.',
          explanation:
            'MAC addresses permanently identify hardware NICs on a local LAN, while IP addresses logically locate devices across interconnected WANs and change as you join new networks.',
          marks: 3,
        },
        {
          id: 'ICT-1.2.3-Q08',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A national supermarket shares its internal staff rotas on a private company web portal, and also gives approved dairy farmers secure login access to a separate portal to view live milk stock forecasts.',
          prompt:
            'What are these TWO private web networks correctly called?',
          options: [
            'A Peer-to-Peer Ring and a Bus hub',
            'An Intranet (for internal staff only) and an Extranet (extending controlled access to external suppliers)',
            'A Modem and a Gateway',
            'Two public Internets',
          ],
          correctIndex: 1,
          hint: '"Intra-" means inside the organisation; "Extra-" extends controlled access outside to trusted partners.',
          explanation:
            'An Intranet is restricted strictly to internal employees, whereas an Extranet securely opens selected internal resources to authorised external partners such as suppliers or customers.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.3-Q09',
          type: 'multi-select',
          difficulty: 'core',
          scenario:
            'A school’s ICT suite slows down dramatically whenever 30 students stream HD training videos at the same time.',
          prompt:
            'Select ALL THREE factors that directly affect a network’s performance and data-transfer speed.',
          options: [
            'Available bandwidth and contention (number of simultaneous users sharing the link)',
            'Whether students use light mode or dark mode in their browser',
            'Transmission medium and wireless interference (e.g. fibre/Cat6 cable vs congested Wi-Fi through thick walls)',
            'The colour of the plastic monitor stands',
            'Network hardware capability (e.g. legacy hub causing collisions vs modern gigabit switch)',
          ],
          correctIndices: [0, 2, 4],
          hint: 'Think of bandwidth, concurrent users, cable/signal quality, interference, and switch vs hub hardware.',
          explanation:
            'Network performance depends on bandwidth, concurrent user load (contention), transmission medium/latency/interference, and switching/routing hardware speed.',
          marks: 2,
        },
        {
          id: 'ICT-1.2.3-Q10',
          type: 'mcq',
          difficulty: 'exam-challenge',
          scenario:
            'A robotics company deploys autonomous factory sensors that process collision-avoidance video on a local mini-server right inside the factory floor instead of sending raw video hundreds of miles to a distant cloud data centre.',
          prompt:
            'Which emerging network technology is this firm using to minimise latency?',
          options: [
            'Edge computing',
            'POP3 email archiving',
            'Hub broadcasting',
            'Dial-up modem modulation',
          ],
          correctIndex: 0,
          hint: 'Processing happens close to the "edge" of the network where data is generated.',
          explanation:
            'Edge computing processes time-critical data close to the source device rather than round-tripping to distant cloud servers, dramatically lowering latency and saving WAN bandwidth.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.3-Q11',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'An attacker sits on a café’s unencrypted public Wi-Fi running software that silently captures passing network packets to read login cookies and plain-text emails.',
          prompt:
            'What is this network interception technique called, and which protocol best protects web logins against it?',
          options: [
            'Cloud hosting — mitigated by removing the NIC',
            'Packet switching — mitigated by switching from Star to Bus topology',
            'DNS lookup — mitigated by using a repeater',
            'Packet sniffing — mitigated by using HTTPS encryption',
          ],
          correctIndex: 3,
          hint: 'Capturers "sniff" passing packets; encryption scrambles the payload so intercepted packets are unreadable.',
          explanation:
            'Packet sniffing intercepts network packets in transit. Encrypting traffic via HTTPS (TLS) or a VPN ensures sniffed payloads appear as unreadable ciphertext.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.3-Q12',
          type: 'short-answer',
          difficulty: 'exam-challenge',
          scenario:
            'A growing accountancy firm with 35 staff is replacing its old Ring network with a Star Client-Server LAN and deciding whether to host client files on Cloud Computing servers or an In-House server.',
          prompt:
            'Give TWO reasons why a Star topology is better than a Ring topology for this 35-person office (2 marks), then evaluate ONE benefit and ONE drawback of using Cloud Computing instead of an In-House server (2 marks). (4 marks)',
          placeholder:
            'Compare Star vs Ring (fault tolerance, adding PCs), then give one pro and one con of Cloud vs In-House servers...',
          modelAnswer:
            'Star vs Ring: (1) In a Star network, if one workstation’s cable breaks, only that single PC loses connection, whereas a single cable break in a Ring stops data flow around the whole loop; (2) New PCs can be plugged into a Star switch without disconnecting the rest of the office, unlike breaking a Ring loop to insert a node. Cloud vs In-House: Benefit — Cloud storage scales easily on demand and lets accountants access files securely from home or client sites with automatic provider backups and no server maintenance. Drawback — The firm depends completely on a reliable internet connection (downtime halts work), pays recurring subscription fees, and entrusts sensitive client financial data to a third-party provider.',
          markScheme: [
            {
              id: 'ms1',
              point:
                'Star vs Ring #1: Single cable/node failure in Star affects only that PC, whereas a break in a Ring brings down the entire network',
              keywords: ['single', 'cable', 'break', 'fail', 'whole', 'ring', 'isolated'],
              marks: 1,
            },
            {
              id: 'ms2',
              point:
                'Star vs Ring #2: Easy to add/remove workstations (or troubleshoot faults) without disrupting the rest of the office / faster dedicated switch paths',
              keywords: ['add', 'new', 'disrupt', 'expand', 'troubleshoot', 'switch', 'faster'],
              marks: 1,
            },
            {
              id: 'ms3',
              point:
                'Cloud benefit: Remote access from anywhere, easy scalability, automatic provider backups/maintenance, or lower upfront hardware cost',
              keywords: ['remote', 'anywhere', 'scal', 'backup', 'maintenance', 'upfront'],
              marks: 1,
            },
            {
              id: 'ms4',
              point:
                'Cloud drawback: Total reliance on internet connectivity, ongoing subscription costs, or security/privacy concerns handing sensitive data to a third party',
              keywords: ['internet', 'offline', 'subscription', 'ongoing', 'third party', 'third-party', 'security', 'privacy'],
              marks: 1,
            },
          ],
          hint: 'Contrast Star vs Ring fault isolation & expansion, then balance Cloud convenience/scalability against internet dependency/subscription/third-party risk.',
          explanation:
            'Star outperforms Ring in fault isolation and easy expansion; Cloud eliminates server hardware upkeep and enables remote work, but introduces internet dependency and third-party data governance.',
          marks: 4,
        },
      ],
    },

    // =========================================================================
    // 1.2.4 Different types of connectivity
    // =========================================================================
    {
      id: 'ict-1.2.4',
      code: '1.2.4',
      title: 'Different types of connectivity',
      knowledgeCard: {
        summary:
          'Connectivity links devices across short, medium, or long distances via wireless radio/satellite waves or physical cables. Choosing a connection method balances range, bandwidth, latency, portability, power delivery, interference, and cost.',
        keyTerms: [
          {
            term: 'Short-Range Wireless',
            definition:
              'Wi-Fi (high-speed wireless LAN up to ~50–100m indoors), Bluetooth / IEEE 802.15.1 (low-power personal area networking ~10m for headphones/keyboards), NFC (ultra-short ~4cm contactless payments & pairing), RFID (radio tags for stock tracking/keycards).',
          },
          {
            term: 'Medium-Range Wireless (Cellular & Hotspots)',
            definition:
              '3G, 4G LTE, and 5G cellular networks connect mobile devices over kilometres via cell masts; 5G delivers ultra-high bandwidth and ultra-low latency for IoT/streaming; mobile hotspots tether laptops via cellular data.',
          },
          {
            term: 'Long-Range Wireless (Microwave & Satellite)',
            definition:
              'Microwave links transmit high-bandwidth line-of-sight beams between towers (up to ~50km, affected by heavy rain/obstacles). Satellite reaches remote rural/ocean/mountain areas globally, though with higher latency and cost.',
          },
          {
            term: 'Wired Connectivity (Ethernet & USB Family)',
            definition:
              'Ethernet (Cat5e/Cat6 twisted-pair or fibre) provides fast, stable, interference-resistant LAN connections. USB connects peripherals; Micro-USB is a legacy asymmetric mobile connector; USB-C is the modern reversible universal standard.',
          },
          {
            term: 'USB-C Key Benefits',
            definition:
              'High-speed data transfer (10 Gbps+ on USB 3.2 Gen 2), high-wattage USB Power Delivery (up to 240W charging laptops & monitors), reversible symmetrical plug (never upside-down), video output support, and EU/UK industry standardisation reducing e-waste.',
          },
        ],
        examTips: [
          'Memorise the exact USB-C specification highlights: 10 Gbps+ transfer speed, up to 240W power delivery, reversible plug orientation, and universal standardisation cutting cable clutter/e-waste.',
          'Remember Bluetooth’s standard code (`802.15.1`) and NFC’s ultra-short range (~4 cm) which makes contactless payments inherently safer against distant eavesdropping.',
          'Always justify wired Ethernet over Wi-Fi when a scenario highlights stability, thick stone walls, high security, or lag-free desktop gaming/office work.',
        ],
      },
      questions: [
        {
          id: 'ICT-1.2.4-Q01',
          type: 'categorise',
          difficulty: 'foundation',
          prompt:
            'Sort each wireless technology into Short-Range, Medium-Range (Cellular), or Long-Range Wireless.',
          categories: [
            { id: 'short', label: 'Short-Range Wireless', description: 'Centimetres to ~100 metres' },
            { id: 'med', label: 'Medium-Range Wireless', description: 'Cellular masts across towns' },
            { id: 'long', label: 'Long-Range Wireless', description: 'Point-to-point towers & global' },
          ],
          items: [
            { id: 'i1', text: 'NFC contactless payment tap (~4 cm)', categoryId: 'short' },
            { id: 'i2', text: 'Bluetooth (802.15.1) & indoor Wi-Fi', categoryId: 'short' },
            { id: 'i3', text: '4G LTE and 5G mobile networks', categoryId: 'med' },
            { id: 'i4', text: 'Smartphone cellular hotspot tethering', categoryId: 'med' },
            { id: 'i5', text: 'Line-of-sight microwave dish link', categoryId: 'long' },
            { id: 'i6', text: 'Orbital satellite broadband for remote ships/farms', categoryId: 'long' },
          ],
          hint: 'NFC/Bluetooth/Wi-Fi are short-range; 4G/5G/hotspots are medium-range; microwave and satellite cover long distances.',
          explanation:
            'Wireless technologies trade range against power, speed, and latency across short-range (NFC, RFID, Bluetooth, Wi-Fi), medium-range (3G/4G/5G), and long-range (microwave, satellite) tiers.',
          marks: 3,
        },
        {
          id: 'ICT-1.2.4-Q02',
          type: 'multi-select',
          difficulty: 'core',
          scenario:
            'A college standardises all new student laptops, chargers, and external SSDs on USB-C instead of older USB-A and Micro-USB ports.',
          prompt:
            'Select ALL FOUR genuine benefits of USB-C over legacy Micro-USB connectors.',
          options: [
            'Supports up to 240W USB Power Delivery, capable of fast-charging full laptops as well as phones',
            'Industry standardisation means one universal charger works across devices, cutting e-waste',
            'High-speed data transfer rates of 10 Gbps (and higher on newer specs)',
            'Transmits radio waves 30 km through solid mountain rock without a cable',
            'Reversible symmetrical connector that plugs in either way up, reducing port wear',
          ],
          correctIndices: [0, 1, 2, 4],
          hint: 'USB-C is a wired standard—select the four factual physical, speed, power, and standardisation wins.',
          explanation:
            'USB-C delivers reversible usability, 10 Gbps+ speeds, up to 240W charging, video output, and cross-device standardisation that dramatically reduces duplicate chargers and e-waste.',
          marks: 2,
        },
        {
          id: 'ICT-1.2.4-Q03',
          type: 'mcq',
          difficulty: 'foundation',
          scenario:
            'A commuter taps their smartphone against a train ticket barrier to pay automatically without entering a PIN.',
          prompt:
            'Which short-range wireless standard powers contactless smartphone payments at distances under 4 cm?',
          options: [
            'Ethernet RJ45',
            'Microwave beam',
            'NFC (Near Field Communication)',
            'Satellite link',
          ],
          correctIndex: 2,
          hint: 'Its very short ~4 cm range requires an intentional close tap.',
          explanation:
            'NFC operates at very short range (typically under 4 cm), making it fast and well suited to contactless tap payments and travel cards while minimising accidental reads.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.4-Q04',
          type: 'matching',
          difficulty: 'core',
          scenario:
            'A Welsh hill farm operates across isolated mountain valleys where fibre broadband cables have never been laid, alongside a barn office and smart livestock tags.',
          prompt:
            'Match each connectivity technology to the best use case on the farm.',
          pairs: [
            {
              id: 'c1',
              left: 'Satellite broadband',
              right:
                'Provides internet access to the isolated farmhouse where no underground fibre or 4G mast reaches',
            },
            {
              id: 'c2',
              left: 'RFID tags',
              right:
                'Attached to sheep ear-tags so handheld scanners log herd health records quickly in the pen',
            },
            {
              id: 'c3',
              left: 'Wired Ethernet',
              right:
                'Connects the main farm office desktop PC directly to the router for stable, lag-free accounting uploads',
            },
            {
              id: 'c4',
              left: 'Bluetooth (802.15.1)',
              right:
                'Links the farmer’s hands-free headset to their smartphone inside the tractor cab over a few metres',
            },
          ],
          hint: 'Satellite solves remote rural blackspots; RFID tracks livestock tags; Bluetooth pairs personal cab accessories.',
          explanation:
            'Real-world organisations blend wired and wireless methods according to range, terrain, mobility, and reliability requirements.',
          marks: 4,
        },
        {
          id: 'ICT-1.2.4-Q05',
          type: 'fill-blanks',
          difficulty: 'core',
          prompt:
            'Complete the comparison between Bluetooth and cellular 5G connectivity.',
          segments: [
            'Bluetooth (IEEE ',
            ') is a low-power short-range wireless standard designed for personal devices such as wireless mice and speakers within roughly 10 metres. In contrast, ',
            ' is a next-generation cellular network offering multi-gigabit speeds and ultra-low ',
            ', enabling real-time control of autonomous vehicles and remote surgery.',
          ],
          answers: ['802.15.1', '5G', 'latency'],
          wordBank: [
            '802.15.1',
            '5G',
            'latency',
            'Micro-USB',
            'NFC',
            'storage capacity',
          ],
          hint: 'Recall Bluetooth’s IEEE number and the term for network response delay.',
          explanation:
            'Bluetooth (802.15.1) excels at low-energy short-range pairing, while 5G combines high throughput with ultra-low latency (minimal delay) for time-critical mobile and IoT services.',
          marks: 3,
        },
        {
          id: 'ICT-1.2.4-Q06',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'Two hospital buildings sit 4 km apart on opposite sides of a river valley and want a fast private wireless link without digging trenches under the river.',
          prompt:
            'Which long-range wireless technology uses rooftop directional dishes to send high-bandwidth signals directly between the two buildings, and what is its main limitation?',
          options: [
            'Bluetooth — requires a USB-C cable between both rooftops',
            'Microwave link — requires clear line-of-sight and can suffer degradation in heavy rain or fog',
            'NFC — requires buildings to be less than 4 cm apart',
            'Dial-up modem — blocked by solar eclipses',
          ],
          correctIndex: 1,
          hint: 'Think of rooftop point-to-point dish links across valleys.',
          explanation:
            'Point-to-point microwave dishes transmit high-speed signals between towers up to ~50 km apart, provided there is unobstructed line-of-sight, though heavy rain/snow ("rain fade") can degrade signal quality.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.4-Q07',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A busy esports café notices competitive players lagging whenever dozens of visitors connect smartphones to the same Wi-Fi access point.',
          prompt:
            'Why will cabling every gaming PC with Wired Ethernet solve this issue?',
          options: [
            'Wired Ethernet provides dedicated, higher-stability bandwidth free from wireless signal interference and wall attenuation',
            'Wired Ethernet automatically doubles the speed of the café’s CPU cores',
            'Wired Ethernet uses zero network switches',
            'Wired Ethernet allows players to carry desktop towers outside into the street',
          ],
          correctIndex: 0,
          hint: 'Compare shared radio spectrum interference against dedicated twisted-pair cabling.',
          explanation:
            'Wired Ethernet avoids radio interference, thick-wall attenuation, and shared Wi-Fi airtime contention, giving consistently low latency and stable throughput.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.4-Q08',
          type: 'multi-select',
          difficulty: 'core',
          scenario:
            'A travelling craft-fair seller needs to accept card payments on a tablet in a rural outdoor marquee with no fixed Wi-Fi.',
          prompt:
            'Select ALL TWO connectivity methods that work together here to link the card reader to the tablet and reach the bank online.',
          options: [
            'PS/2 keyboard port',
            'Bluetooth (to pair the handheld contactless card reader wirelessly to the seller’s tablet)',
            '4G/5G cellular data or mobile hotspot (to connect the tablet to the payment processor over the internet)',
            'Wired VGA monitor cable',
          ],
          correctIndices: [1, 2],
          hint: 'One short-range wireless method connects the card reader locally; one medium-range method reaches the internet.',
          explanation:
            'Bluetooth links the portable card terminal locally to the tablet, while 4G/5G (or a phone hotspot) routes the encrypted payment request to the bank over the mobile network.',
          marks: 2,
        },
        {
          id: 'ICT-1.2.4-Q09',
          type: 'mcq',
          difficulty: 'core',
          prompt:
            'Why is satellite broadband generally avoided for real-time online gaming or rapid financial trading when fibre broadband is available?',
          options: [
            'Satellite dishes only work inside basement server rooms',
            'Satellite links are capped at 4 cm range',
            'Satellites can only transmit black-and-white text emails',
            'Signals must travel thousands of kilometres to orbit and back, creating noticeably higher latency (delay) and higher subscription cost',
          ],
          correctIndex: 3,
          hint: 'Think of the physical round-trip travel time of signals to space and back.',
          explanation:
            'Even though modern LEO satellites reduce delay compared to geostationary orbit, satellite still exhibits higher latency, weather sensitivity, and cost than wired fibre broadband.',
          marks: 1,
        },
        {
          id: 'ICT-1.2.4-Q10',
          type: 'short-answer',
          difficulty: 'exam-challenge',
          scenario:
            'A small design agency is fitting out a two-storey Victorian stone office building. Its graphic designers use stationary desktop PCs handling huge 4 GB video files, while visiting clients need quick guest internet access on phones and laptops.',
          prompt:
            'Recommend and justify the most appropriate connectivity method for BOTH the stationary graphic design desktops AND the visiting clients, giving TWO reasons for the desktop choice and ONE for the client choice. (4 marks)',
          placeholder:
            'Recommend wired Ethernet for the desktops (with 2 justified reasons) and Wi-Fi for visiting clients (with 1 justified reason)...',
          modelAnswer:
            'For the graphic designers’ stationary desktop PCs, use Wired Ethernet (Cat6/fibre): (1) it delivers consistently high, stable transfer speeds without drops when moving huge 4 GB video files; (2) thick Victorian stone walls weaken Wi-Fi signals, whereas Ethernet avoids wireless interference and offers stronger physical security. For visiting clients, provide a segregated guest Wi-Fi access point so visitors can connect laptops and smartphones wirelessly without hunting for cables or Ethernet adapters (which most phones lack).',
          markScheme: [
            {
              id: 'ms1',
              point: 'Recommends Wired Ethernet (or fibre LAN) for the stationary graphic design desktop PCs',
              keywords: ['ethernet', 'wired', 'cable', 'fibre', 'fiber', 'cat6'],
              marks: 1,
            },
            {
              id: 'ms2',
              point:
                'First justified reason for wired desktops: faster/more reliable/consistent bandwidth for large 4 GB video files',
              keywords: ['fast', 'speed', 'stable', 'reliable', '4 gb', 'large', 'bandwidth', 'consistent'],
              marks: 1,
            },
            {
              id: 'ms3',
              point:
                'Second justified reason for wired desktops: avoids signal attenuation through Victorian stone walls / less interference / higher security than Wi-Fi',
              keywords: ['stone', 'wall', 'interference', 'secur', 'signal', 'drop', 'attenuat'],
              marks: 1,
            },
            {
              id: 'ms4',
              point:
                'Recommends Wi-Fi (wireless) for visiting clients, justified by portability / phones & tablets lack Ethernet ports / convenient guest access',
              keywords: ['wi-fi', 'wifi', 'wireless', 'portable', 'phone', 'tablet', 'client', 'guest', 'convenien'],
              marks: 1,
            },
          ],
          hint: 'Link thick stone walls + 4 GB files to Wired Ethernet, and guest phones/laptops to Wi-Fi.',
          explanation:
            'Matching wired Ethernet to high-bandwidth stationary workstations in stone buildings and guest Wi-Fi to mobile visitors demonstrates strong WJEC scenario application.',
          marks: 4,
        },
      ],
    },
  ],
}
