import type { Unit } from '../../../types/quiz'

export const unit1_1: Unit = {
  id: 'ict-u1.1',
  code: '1.1',
  title: 'How IT can be used to fulfil the needs of organisations and individuals',
  description:
    'Hardware devices, systems and applications software, and IT-powered services used by businesses and individuals.',
  topics: [
    // =========================================================================
    // 1.1.1 Functionality of different hardware devices
    // =========================================================================
    {
      id: 'ict-1.1.1',
      code: '1.1.1',
      title: 'Functionality of different hardware devices',
      knowledgeCard: {
        summary:
          'Hardware is the physical equipment of a computer system, spanning input devices, output devices, secondary storage media, internal system components, and connection ports. Choosing suitable hardware depends on the user’s task, environment, budget, portability, speed, and accessibility needs.',
        keyTerms: [
          {
            term: 'Desktop vs Tablet/Smartphone',
            definition:
              'Desktops provide higher processing power, larger displays, ergonomic keyboards, and easy upgrades at a fixed workstation; tablets and smartphones prioritise portability, battery life, touchscreens, and built-in cameras/sensors.',
          },
          {
            term: 'Input Readers (OMR, MICR, Barcode, QR, RFID, Magnetic Stripe)',
            definition:
              'Automated data-capture devices: OMR reads shaded exam/lottery marks; MICR reads magnetic-ink bank cheque numbers; barcode/QR scanners read optical codes; RFID uses radio waves without line-of-sight; magnetic stripe readers swipe card data.',
          },
          {
            term: 'Printers & Plotters',
            definition:
              'Inkjet suits low-volume colour photos; laser suits fast high-volume office text; dot matrix uses impact pins for multi-part carbon forms; thermal prints heat-sensitive till receipts; dye-sublimation prints studio-grade photos/ID cards; plotters draw huge precise CAD blueprints; 3D printers fuse material layer by layer from a digital CAD model.',
          },
          {
            term: 'Storage Media (SSD, HDD, Magnetic Tape, Optical, Cloud)',
            definition:
              'Evaluated by cost per GB, capacity, reliability, durability, portability, and speed. SSDs have no moving parts (fast & shock-resistant); HDDs give cheap high capacity; magnetic tape archives huge backups cheaply; optical (CD/DVD/Blu-ray) suits physical distribution; cloud offers remote access but relies on internet.',
          },
          {
            term: 'CPU (Control Unit & ALU)',
            definition:
              'Central Processing Unit fetches, decodes, and executes instructions. The Control Unit (CU) coordinates data flow and timing signals; the Arithmetic Logic Unit (ALU) performs arithmetic calculations and logical comparisons.',
          },
          {
            term: 'Internal Components (RAM, Motherboard, GPU, Sound Card, NIC)',
            definition:
              'RAM is volatile main memory storing active programs/data; the motherboard connects all components; the graphics card renders images/3D; the sound card processes audio; the NIC (Network Interface Card) connects the device to a wired or wireless network.',
          },
          {
            term: 'Hardware Ports',
            definition:
              'HDMI & DisplayPort carry high-definition digital video + audio; DVI carries digital video; VGA carries legacy analogue video; USB connects general peripherals; Ethernet (RJ45) connects wired LANs; PS/2 (legacy keyboard/mouse), Serial & Parallel (legacy industrial/printer ports).',
          },
        ],
        examTips: [
          'When comparing storage devices in WJEC exams, always structure points around the six criteria: cost, capacity, reliability, durability, portability, and speed.',
          'Never confuse a barcode scanner (requires line-of-sight, one item at a time) with an RFID reader (uses radio waves, reads multiple tags without line-of-sight).',
          'For 3D printing scenario questions, know both the layer-by-layer additive manufacturing process and risks such as intellectual property (copyright/patent infringement) and product liability if a printed part fails.',
          'Always link hardware recommendations directly back to the named organisation in the scenario (e.g., supermarket checkout, bank cheque processing, architect firm).',
        ],
      },
      questions: [
        {
          id: 'ICT-1.1.1-Q01',
          type: 'mcq',
          difficulty: 'foundation',
          scenario:
            'A busy UK supermarket chain is upgrading its self-checkout tills to print customer receipts rapidly and quietly with minimal ink maintenance.',
          prompt:
            'Which type of printer is most suitable for printing till receipts at the supermarket checkouts?',
          options: [
            'Wide-format plotter',
            'Thermal printer',
            'Dot matrix printer',
            'Dye-sublimation printer',
          ],
          correctIndex: 1,
          hint: 'Think of the heat-sensitive paper rolls used in shop tills that never need ink cartridges.',
          explanation:
            'Thermal printers use heated pins on special heat-sensitive paper, making them fast, quiet, compact, and free from ink/toner replacement costs—ideal for supermarket receipts.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.1-Q02',
          type: 'mcq',
          difficulty: 'foundation',
          prompt:
            'Which two main components inside a CPU are responsible for coordinating instruction execution and performing mathematical/logical operations?',
          options: [
            'Control Unit (CU) and Arithmetic Logic Unit (ALU)',
            'Graphics card and Sound card',
            'RAM and Solid-State Drive (SSD)',
            'Motherboard and Network Interface Card (NIC)',
          ],
          correctIndex: 0,
          hint: 'One unit directs timing and signals, while the other does arithmetic and logic.',
          explanation:
            'Inside the CPU, the Control Unit manages the fetch-decode-execute cycle and data flow, while the Arithmetic Logic Unit (ALU) executes arithmetic calculations and logical comparisons.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.1-Q03',
          type: 'matching',
          difficulty: 'core',
          scenario:
            'A high-street bank and a national exam board use specialist automated input readers to reduce manual typing errors.',
          prompt:
            'Match each automated input reader to its real-world application.',
          pairs: [
            {
              id: 'p1',
              left: 'MICR reader',
              right:
                'Reads special magnetic-ink account numbers printed along the bottom of bank cheques',
            },
            {
              id: 'p2',
              left: 'OMR reader',
              right:
                'Detects shaded pencil marks on multiple-choice exam sheets or lottery slips',
            },
            {
              id: 'p3',
              left: 'RFID reader',
              right:
                'Uses radio waves to track warehouse pallets or contactless stock tags without line-of-sight',
            },
            {
              id: 'p4',
              left: 'Biometric scanner',
              right:
                'Verifies staff identity using unique biological traits such as a fingerprint or iris pattern',
            },
          ],
          hint: 'MICR contains "Magnetic Ink" (cheques), while OMR stands for Optical Mark Recognition.',
          explanation:
            'MICR reads magnetic ink on cheques even if overwritten, OMR detects mark positions on forms, RFID reads radio tags wirelessly without direct sight, and biometrics authenticate unique physical traits.',
          marks: 4,
        },
        {
          id: 'ICT-1.1.1-Q04',
          type: 'categorise',
          difficulty: 'foundation',
          prompt:
            'Sort each hardware device into Input Devices, Output Devices, or Secondary Storage.',
          categories: [
            { id: 'input', label: 'Input Devices', description: 'Capture data into the system' },
            { id: 'output', label: 'Output Devices', description: 'Present processed results' },
            { id: 'storage', label: 'Secondary Storage', description: 'Retain data long-term' },
          ],
          items: [
            { id: 'i1', text: 'Graphics tablet', categoryId: 'input' },
            { id: 'i2', text: 'Concept keyboard', categoryId: 'input' },
            { id: 'i3', text: 'Wide-format plotter', categoryId: 'output' },
            { id: 'i4', text: '3D printer', categoryId: 'output' },
            { id: 'i5', text: 'Magnetic tape cartridge', categoryId: 'storage' },
            { id: 'i6', text: 'Solid-State Drive (SSD)', categoryId: 'storage' },
          ],
          hint: 'Ask yourself whether data flows INTO the computer, OUT to the user, or is SAVED persistently.',
          explanation:
            'Graphics tablets and concept keyboards send user input to the computer; plotters and 3D printers produce physical outputs; magnetic tape and SSDs store data non-volatilely.',
          marks: 3,
        },
        {
          id: 'ICT-1.1.1-Q05',
          type: 'fill-blanks',
          difficulty: 'core',
          scenario:
            'A robotics engineering firm uses desktop workstations to design and prototype custom drone brackets.',
          prompt:
            'Complete the explanation of how a 3D printer creates a prototype part.',
          segments: [
            'First, an engineer designs a digital 3D model using ',
            ' software. The file is sliced into thin horizontal layers, and the 3D printer heats filament and deposits melted material ',
            ' onto the build plate until the solid object is formed. Organisations must consider ',
            ' risks if someone prints patented replacement parts without permission.',
          ],
          answers: ['CAD', 'layer by layer', 'intellectual property'],
          wordBank: [
            'CAD',
            'layer by layer',
            'intellectual property',
            'defragmentation',
            'impact pins',
            'volatile memory',
          ],
          hint: 'Think of the acronym for Computer-Aided Design and the legal right protecting inventions/designs.',
          explanation:
            '3D printing is an additive process driven by CAD models, fusing material layer by layer. Unauthorised copying of branded parts raises intellectual property (copyright/patent) and safety liability issues.',
          marks: 3,
        },
        {
          id: 'ICT-1.1.1-Q06',
          type: 'multi-select',
          difficulty: 'core',
          scenario:
            'Field technicians at an agricultural farm repair company carry rugged laptops while driving across uneven fields.',
          prompt:
            'Select ALL THREE reasons why Solid-State Drives (SSDs) are preferred over Magnetic Hard Disk Drives (HDDs) in these field laptops.',
          options: [
            'Faster boot times and quicker read/write access to repair manuals',
            'Unlimited free remote backup without an internet connection',
            'No moving mechanical parts, making them far more durable against knocks and vibrations',
            'Lower cost per gigabyte than high-capacity HDDs or magnetic tape',
            'Lower power consumption and silent operation, extending battery life in the field',
          ],
          correctIndices: [0, 2, 4],
          hint: 'HDDs are usually cheaper per GB than SSDs—focus on durability, speed, and battery efficiency.',
          explanation:
            'SSDs use flash memory with no spinning platters, giving superior shock resistance, faster data access, and lower power draw—crucial for mobile technicians. HDDs remain cheaper per GB.',
          marks: 2,
        },
        {
          id: 'ICT-1.1.1-Q07',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A school music department connects an electronic piano keyboard to a desktop PC so students can record digital note data (pitch, velocity, duration) directly into composition software.',
          prompt:
            'Which specialist input interface/device is used for this purpose?',
          options: [
            'Braille keyboard',
            'Concept keyboard',
            'Flatbed scanner',
            'MIDI (Musical Instrument Digital Interface)',
          ],
          correctIndex: 3,
          hint: 'This industry-standard interface transmits musical performance signals rather than raw audio.',
          explanation:
            'MIDI transmits digital event messages (such as which key was pressed, how hard, and for how long) between electronic instruments and computer software.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.1-Q08',
          type: 'matching',
          difficulty: 'core',
          prompt:
            'Match each hardware port on a school workstation to its primary purpose.',
          pairs: [
            {
              id: 'port1',
              left: 'HDMI',
              right:
                'Carries uncompressed high-definition digital video and audio to monitors or projectors',
            },
            {
              id: 'port2',
              left: 'VGA',
              right:
                'Legacy 15-pin connector that transmits analogue video signals only (no audio)',
            },
            {
              id: 'port3',
              left: 'Ethernet (RJ45)',
              right:
                'Connects a computer to a wired local area network switch or router',
            },
            {
              id: 'port4',
              left: 'PS/2',
              right:
                'Legacy round 6-pin port historically dedicated to wired keyboards and mice',
            },
          ],
          hint: 'VGA is the older blue analogue video port, whereas HDMI sends both digital video and sound.',
          explanation:
            'HDMI delivers digital video + audio, VGA is legacy analogue video-only, Ethernet connects wired LAN cables, and PS/2 is a legacy keyboard/mouse interface largely replaced by USB.',
          marks: 4,
        },
        {
          id: 'ICT-1.1.1-Q09',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A fast-food restaurant uses a wipe-clean checkout pad printed with picture icons of burgers, fries, and drinks instead of standard letters.',
          prompt:
            'What type of input device is this restaurant using, and why is it effective?',
          options: [
            'A QWERTY keyboard, because staff can type full essays about each meal',
            'A trackball, because it requires less desk space than a printer',
            'A concept keyboard, because each overlay key maps directly to a menu item for faster, error-free entry',
            'A Braille keyboard, because it speeds up barcode scanning',
          ],
          correctIndex: 2,
          hint: 'Each programmable flat key represents a whole concept or product rather than a single letter.',
          explanation:
            'Concept keyboards use customisable picture/text overlays that are splash-proof and let staff enter orders with a single tap, boosting speed and cutting spelling/pricing errors.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.1-Q10',
          type: 'multi-select',
          difficulty: 'exam-challenge',
          scenario:
            'A hospital radiology department is specifying new desktop workstations to view high-resolution MRI scans and connect reliably to the hospital intranet.',
          prompt:
            'Select ALL THREE internal components that directly enable smooth rendering of detailed scans, holding open patient datasets, and connecting to the hospital network.',
          options: [
            'Network Interface Card (NIC) to connect securely to the hospital network',
            'Optical Blu-ray laser to execute CPU instructions',
            'Dedicated Graphics Card (GPU) for rendering high-resolution medical imaging',
            'Dot matrix print head for carbon-copy prescriptions',
            'High-capacity RAM (main memory) to hold active imaging software and large scan files',
          ],
          correctIndices: [0, 2, 4],
          hint: 'Focus strictly on internal components inside the system unit (GPU, RAM, NIC).',
          explanation:
            'A dedicated graphics card accelerates high-resolution visual rendering, ample RAM keeps large scan files responsive during active work, and a NIC enables network connectivity.',
          marks: 2,
        },
        {
          id: 'ICT-1.1.1-Q11',
          type: 'short-answer',
          difficulty: 'exam-challenge',
          scenario:
            'A regional hospital archives 15 terabytes of historical patient records every month and also equips ward nurses with mobile devices to update bedside charts.',
          prompt:
            'Recommend ONE suitable secondary storage medium for the monthly archive and justify your choice using TWO storage criteria, then explain ONE advantage of tablets over desktop PCs for ward nurses. (4 marks)',
          placeholder:
            'Recommend a storage medium (e.g. magnetic tape / cloud / HDD) with two clear criteria, then compare tablets vs desktops for ward nurses...',
          modelAnswer:
            'Magnetic tape (or high-capacity HDD/NAS array) is suitable for archiving 15 TB monthly because it offers very high storage capacity and a very low cost per gigabyte, while remaining durable for long-term off-site storage. For ward nurses, tablets are far more portable than desktop PCs because they are lightweight, battery-powered, and use touchscreens, allowing nurses to update patient notes directly at the bedside without walking back to a fixed desk.',
          markScheme: [
            {
              id: 'ms1',
              point:
                'Recommends a valid high-capacity archive medium (magnetic tape, high-capacity HDD/RAID, or enterprise cloud storage)',
              keywords: ['tape', 'magnetic tape', 'hdd', 'hard disk', 'cloud'],
              marks: 1,
            },
            {
              id: 'ms2',
              point:
                'First justified storage criterion linked to 15 TB archive (e.g., very high capacity OR low cost per GB / cost-effective)',
              keywords: ['capacity', 'cheap', 'cost', 'terabyte', 'large', 'affordable'],
              marks: 1,
            },
            {
              id: 'ms3',
              point:
                'Second justified storage criterion (e.g., reliability/longevity for archiving, off-site portability, or remote access if cloud)',
              keywords: ['reliable', 'durable', 'off-site', 'archive', 'long-term', 'backup', 'remote'],
              marks: 1,
            },
            {
              id: 'ms4',
              point:
                'Explains a clear advantage of tablets over desktops for ward nurses (portable / lightweight / battery-powered / bedside data entry / touchscreen)',
              keywords: ['portable', 'bedside', 'lightweight', 'battery', 'touchscreen', 'walk', 'move'],
              marks: 1,
            },
          ],
          hint: 'Name a high-capacity archive medium (like magnetic tape), justify with two criteria (cost, capacity, durability), and explain why nurses benefit from mobile tablets.',
          explanation:
            'WJEC 4-mark hardware questions reward linking specific storage evaluation criteria (cost, capacity, reliability/durability) and device portability directly to the hospital context.',
          marks: 4,
        },
      ],
    },

    // =========================================================================
    // 1.1.2 Functionality of different software
    // =========================================================================
    {
      id: 'ict-1.1.2',
      code: '1.1.2',
      title: 'Functionality of different software',
      knowledgeCard: {
        summary:
          'Software provides the instructions that tell hardware what to do. It divides into Systems Software (Operating Systems and Utility Software that manage and maintain the computer) and Applications Software (productivity, creative, specialist, and communications tools used to complete real-world tasks). Software licensing also distinguishes Open-Source from Proprietary models.',
        keyTerms: [
          {
            term: 'Operating System (OS)',
            definition:
              'Core systems software that manages hardware and software resources: provides the User Interface (GUI/CLI), user account management, file management, memory management, device drivers, and multitasking.',
          },
          {
            term: 'Utility Software',
            definition:
              'Housekeeping tools that maintain, optimise, or secure a system: antivirus, firewall, encryption, backup, file compression, disk defragmentation, systems cleaner, package installer, and file explorer.',
          },
          {
            term: 'Applications Software',
            definition:
              'Programs built for end-user tasks: word processors, DTP (desktop publishing), presentation, spreadsheets, databases, photo/video editors, webpage editors, CAD (Computer-Aided Design), and CAM (Computer-Aided Manufacturing).',
          },
          {
            term: 'Open-Source Software',
            definition:
              'Software whose source code is publicly available to view, modify, and redistribute—usually free of licence fees, supported by user communities (e.g., Linux, LibreOffice, GIMP, Blender).',
          },
          {
            term: 'Proprietary Software',
            definition:
              'Closed-source software owned by a vendor who sells paid licences or subscriptions, restricts source-code edits, and provides formal vendor technical support and regular updates (e.g., Microsoft 365, Adobe Photoshop, AutoCAD).',
          },
          {
            term: 'Communications Software',
            definition:
              'Software enabling data transfer and human communication across networks: web browsers, email clients, Instant Messaging (IM), VoIP (voice/video calls over IP), and FTP clients for file transfer.',
          },
        ],
        examTips: [
          'Disk defragmentation reorganises scattered file fragments on mechanical HDDs to speed up reads—never recommend defragmenting an SSD, as it wears out flash cells with no speed gain.',
          'Clearly distinguish Desktop Publishing (DTP, frame-based layout control for brochures/magazines) from Word Processing (linear text documents like letters and reports).',
          'When comparing Open-Source vs Proprietary in exams, cover source-code access, licence cost, customisability, and level of formal vendor support.',
        ],
      },
      questions: [
        {
          id: 'ICT-1.1.2-Q01',
          type: 'mcq',
          difficulty: 'foundation',
          prompt:
            'Which category of software directly manages a computer’s hardware, allocates RAM to running apps, and provides device drivers?',
          options: [
            'Spreadsheet application',
            'Operating System (systems software)',
            'Communications software',
            'Desktop Publishing (DTP) software',
          ],
          correctIndex: 1,
          hint: 'Examples include Windows, macOS, Linux, iOS, and Android.',
          explanation:
            'The Operating System is core systems software responsible for memory management, file management, multitasking, user interfaces, and communicating with peripherals via device drivers.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.2-Q02',
          type: 'categorise',
          difficulty: 'foundation',
          prompt:
            'Sort each software example into Operating System Functions, Utility Software, or Applications Software.',
          categories: [
            { id: 'os', label: 'OS Functions', description: 'Core operating system jobs' },
            { id: 'util', label: 'Utility Software', description: 'Maintenance & security tools' },
            { id: 'app', label: 'Applications Software', description: 'End-user task programs' },
          ],
          items: [
            { id: 'i1', text: 'Memory management & multitasking', categoryId: 'os' },
            { id: 'i2', text: 'Device drivers & user account control', categoryId: 'os' },
            { id: 'i3', text: 'Disk defragmentation tool', categoryId: 'util' },
            { id: 'i4', text: 'File compression & encryption utility', categoryId: 'util' },
            { id: 'i5', text: 'Relational database management app', categoryId: 'app' },
            { id: 'i6', text: 'CAD (Computer-Aided Design)', categoryId: 'app' },
          ],
          hint: 'Utilities maintain/protect the machine; applications create end-user work like designs or records.',
          explanation:
            'Operating systems handle memory, multitasking, users, and drivers; utilities handle defragmentation, compression, and encryption; applications like databases and CAD deliver user tasks.',
          marks: 3,
        },
        {
          id: 'ICT-1.1.2-Q03',
          type: 'matching',
          difficulty: 'core',
          scenario:
            'A growing independent craft business uses several different applications across its studio and finance desk.',
          prompt:
            'Match each application type to the exact business task it performs best.',
          pairs: [
            {
              id: 'p1',
              left: 'Spreadsheet software',
              right:
                'Models monthly cashflow using formulas, functions, and what-if profit forecasts',
            },
            {
              id: 'p2',
              left: 'Desktop Publishing (DTP)',
              right:
                'Arranges text frames and high-res product images precisely for a printed seasonal catalogue',
            },
            {
              id: 'p3',
              left: 'Database software',
              right:
                'Stores structured customer orders, queries purchase history, and generates invoices',
            },
            {
              id: 'p4',
              left: 'CAM software',
              right:
                'Controls a CNC laser cutter directly from digital design coordinates to cut wooden shapes',
            },
          ],
          hint: 'Spreadsheets calculate/model numbers; databases store & query structured records; CAM drives manufacturing machinery.',
          explanation:
            'Spreadsheets excel at numeric modelling, DTP provides frame-based print layout precision, databases query structured records, and CAM translates CAD designs into automated machine movement.',
          marks: 4,
        },
        {
          id: 'ICT-1.1.2-Q04',
          type: 'fill-blanks',
          difficulty: 'core',
          prompt:
            'Complete the explanation of two important utility programs.',
          segments: [
            'A ',
            ' utility reorganises fragmented blocks of files on a magnetic hard drive so pieces are stored contiguously, speeding up read times. Meanwhile, a ',
            ' utility monitors incoming and outgoing network traffic and blocks unauthorised connections based on security rules.',
          ],
          answers: ['defragmentation', 'firewall'],
          wordBank: [
            'defragmentation',
            'firewall',
            'package installer',
            'web browser',
            'spreadsheet',
          ],
          hint: 'One rearranges scattered disk fragments; the other acts as a network barrier.',
          explanation:
            'Disk defragmentation groups scattered file fragments together on HDDs for faster sequential reading, while a firewall filters network packets to block unauthorised traffic.',
          marks: 2,
        },
        {
          id: 'ICT-1.1.2-Q05',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A school’s IT technician regularly uploads updated timetable webpages and PDF newsletters directly from an office PC to the school’s remote web server.',
          prompt:
            'Which communications software tool is specifically designed for transferring batches of files between a local computer and a remote server?',
          options: [
            'FTP (File Transfer Protocol) client',
            'VoIP software',
            'Systems cleaner utility',
            'Instant Messaging (IM) app',
          ],
          correctIndex: 0,
          hint: 'Look at the acronym that literally begins with "File Transfer".',
          explanation:
            'An FTP (or SFTP) client transfers files efficiently between a local machine and a remote server, commonly used for uploading website assets.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.2-Q06',
          type: 'multi-select',
          difficulty: 'core',
          scenario:
            'A charity with a tight budget is deciding whether to deploy Linux and LibreOffice (open-source) instead of paid proprietary office suites.',
          prompt:
            'Select ALL THREE genuine characteristics of Open-Source software.',
          options: [
            'Usually free of per-seat licence fees, lowering upfront software costs',
            'Relies mainly on community forums/documentation rather than guaranteed vendor phone support unless paid separately',
            'Source code is strictly encrypted and legally hidden from every user',
            'Automatically includes a 24/7 commercial service-level agreement from Microsoft',
            'Source code is publicly accessible and can be modified to suit specific organisational needs',
          ],
          correctIndices: [0, 1, 4],
          hint: 'Open-source exposes the source code and cuts licence fees, though formal support is not bundled by default.',
          explanation:
            'Open-source software grants access to source code, removes per-user licence fees, and typically relies on community support (though optional paid enterprise support exists).',
          marks: 2,
        },
        {
          id: 'ICT-1.1.2-Q07',
          type: 'categorise',
          difficulty: 'core',
          prompt:
            'Categorise each characteristic or example under Open-Source Software or Proprietary Software.',
          categories: [
            { id: 'open', label: 'Open-Source Software', description: 'Open code & community-driven' },
            { id: 'prop', label: 'Proprietary Software', description: 'Closed code & vendor-licensed' },
          ],
          items: [
            { id: 'i1', text: 'Linux OS and GIMP image editor', categoryId: 'open' },
            { id: 'i2', text: 'Users can inspect and customise source code', categoryId: 'open' },
            { id: 'i3', text: 'Microsoft 365 and Adobe Premiere Pro', categoryId: 'prop' },
            { id: 'i4', text: 'Paid licences with official vendor technical support', categoryId: 'prop' },
            { id: 'i5', text: 'Source code kept secret as commercial IP', categoryId: 'prop' },
            { id: 'i6', text: 'Rapid community-driven patches with zero licence fee', categoryId: 'open' },
          ],
          hint: 'Check whether the source code is open/free to edit or commercially owned and closed.',
          explanation:
            'Open-source tools like Linux and GIMP expose source code without licence fees; proprietary tools like Microsoft 365 keep source code closed and bundle commercial vendor support.',
          marks: 3,
        },
        {
          id: 'ICT-1.1.2-Q08',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A robotics firm runs weekly automated jobs that shrink large engineering simulation folders into smaller `.zip` archives before copying them to an off-site backup server.',
          prompt:
            'Which TWO utility software types are working together in this workflow?',
          options: [
            'Package installer and Systems cleaner',
            'Device driver and Multitasking kernel',
            'Antivirus utility and File explorer',
            'Compression utility and Backup utility',
          ],
          correctIndex: 3,
          hint: 'Shrinking `.zip` archives reduces file size, and copying off-site preserves copies against loss.',
          explanation:
            'A compression utility shrinks file size to save storage space and bandwidth, while a backup utility automates scheduled copies to a separate storage location.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.2-Q09',
          type: 'mcq',
          difficulty: 'foundation',
          scenario:
            'An international farm-equipment supplier holds weekly video and voice meetings between regional managers in Wales, Germany, and Spain over their existing broadband connection to save on phone bills.',
          prompt:
            'Which type of communications software enables voice and video calls over the internet?',
          options: [
            'FTP client',
            'Disk defragmenter',
            'VoIP (Voice over Internet Protocol)',
            'Webpage HTML editor',
          ],
          correctIndex: 2,
          hint: 'Think of apps like Teams, Zoom, or Skype transmitting speech as IP packets.',
          explanation:
            'VoIP converts analogue speech into digital packets sent over the internet, dramatically reducing international call charges compared to traditional landline networks.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.2-Q10',
          type: 'multi-select',
          difficulty: 'core',
          prompt:
            'Select ALL THREE functions carried out by an Operating System (OS) on a school desktop computer.',
          options: [
            'Managing user accounts, logins, and access permissions',
            'Writing marketing copy for a business brochure',
            'Providing a Graphical User Interface (GUI) and managing files/folders',
            'Allocating RAM and CPU time so multiple programs can multitask smoothly',
            'Physically printing 3D plastic prototypes',
          ],
          correctIndices: [0, 2, 3],
          hint: 'Focus on system-level resource and user management rather than end-user creative work.',
          explanation:
            'An OS manages users/security, RAM and multitasking, files/folders, device drivers, and the user interface.',
          marks: 2,
        },
        {
          id: 'ICT-1.1.2-Q11',
          type: 'short-answer',
          difficulty: 'exam-challenge',
          scenario:
            'A small architectural and craft studio with 8 staff is choosing between proprietary CAD/design software (paid annual subscription) and free open-source alternatives.',
          prompt:
            'Evaluate ONE advantage and ONE disadvantage of choosing proprietary software over open-source software for this studio. (4 marks)',
          placeholder:
            'Explain one developed advantage (e.g. dedicated vendor support / industry compatibility) and one developed disadvantage (e.g. ongoing licence cost / closed code)...',
          modelAnswer:
            'Advantage: Proprietary software includes dedicated vendor technical support, regular security/feature updates, and industry-standard file compatibility, which minimises downtime and ensures clients and contractors can open CAD drawings reliably. Disadvantage: Proprietary software requires expensive recurring licence or subscription fees per user (increasing costs as the 8-person studio grows) and its closed source code cannot be customised in-house to add bespoke workflow tools.',
          markScheme: [
            {
              id: 'ms1',
              point:
                'Identifies a valid advantage of proprietary software (e.g., official vendor technical support, guaranteed updates, industry-standard compatibility, or polished UI/training)',
              keywords: ['support', 'vendor', 'updates', 'compatible', 'standard', 'reliable', 'training'],
              marks: 1,
            },
            {
              id: 'ms2',
              point:
                'Develops the advantage in the studio context (e.g., reduces downtime / clients can open CAD files seamlessly)',
              keywords: ['downtime', 'client', 'cad', 'studio', 'staff', 'quickly', 'help'],
              marks: 1,
            },
            {
              id: 'ms3',
              point:
                'Identifies a valid disadvantage of proprietary software (e.g., ongoing licence/subscription cost, vendor lock-in, or inability to edit source code)',
              keywords: ['cost', 'expensive', 'fee', 'subscription', 'licence', 'license', 'source code', 'lock-in'],
              marks: 1,
            },
            {
              id: 'ms4',
              point:
                'Develops the disadvantage (e.g., recurring expense per employee for a small studio OR cannot tailor features without vendor permission)',
              keywords: ['recurring', 'per user', 'small', 'budget', 'customis', 'modify', 'edit'],
              marks: 1,
            },
          ],
          hint: 'Remember WJEC "Evaluate" questions need developed points: state the factor AND explain its impact on the 8-person studio.',
          explanation:
            'Full marks require one developed benefit (such as formal vendor support or industry file compatibility) and one developed drawback (such as recurring per-seat licence costs or closed source code).',
          marks: 4,
        },
      ],
    },

    // =========================================================================
    // 1.1.3 Services provided by IT
    // =========================================================================
    {
      id: 'ict-1.1.3',
      code: '1.1.3',
      title: 'Services provided by IT',
      knowledgeCard: {
        summary:
          'Modern IT underpins everyday personal services (streaming, e-commerce, banking, booking, blended learning, gaming, wearables) and organisational systems (MIS, payroll, registration, weather forecasting, modern mail handling, cloud storage). Emerging and specialist technologies include AI/expert systems, robotics & bionics, VR/AR, assistive accessibility tools, Blockchain, and IoT.',
        keyTerms: [
          {
            term: 'AI, Machine Learning, Deep Learning & Expert Systems',
            definition:
              'AI mimics human intelligence; Machine Learning lets systems improve from training data; Deep Learning uses multi-layer neural networks; Expert Systems apply a knowledge base and inference engine (IF-THEN rules) to advise like a human specialist (e.g. medical triage).',
          },
          {
            term: 'Robotics & Bionics (Autonomy)',
            definition:
              'Robotics uses programmable autonomous machines to perform dangerous, repetitive, or high-precision tasks; Bionics integrates electronic/mechanical components with biological systems (e.g., myoelectric prosthetic limbs, cochlear implants).',
          },
          {
            term: 'VR vs AR',
            definition:
              'Virtual Reality (VR) fully immerses the user in a computer-generated 3D environment via a headset; Augmented Reality (AR) overlays digital graphics or information onto the real world (e.g., viewing virtual furniture in your living room).',
          },
          {
            term: 'MIS, Payroll & Registration Systems',
            definition:
              'Management Information Systems (MIS) collate operational data into dashboards/reports for managers; Payroll calculates wages, tax, NI, and payslips automatically; Registration systems track school attendance or customer bookings digitally.',
          },
          {
            term: 'Assistive & Accessibility Technology',
            definition:
              'Tools enabling inclusive access: alt text on images, closed captions, high-contrast themes, screen readers, refreshable Braille displays, and speech-to-text dictation.',
          },
          {
            term: 'Emerging Tech: Blockchain & IoT',
            definition:
              'Blockchain is a decentralised, tamper-evident distributed ledger chaining cryptographic blocks (used in supply-chain verification and finance). IoT (Internet of Things) connects everyday physical objects with sensors to exchange data online (e.g., smart thermostats, precision soil sensors on farms).',
          },
        ],
        examTips: [
          'Distinguish VR (total immersion in a simulated world) from AR (digital overlay on top of the real world).',
          'For assistive technology questions, always pair the specific impairment with the matching tool (e.g., visually impaired → screen reader, alt text, refreshable Braille display; hearing impaired → captions; motor impairment → speech-to-text).',
          'When evaluating robotics/automation, balance precision, 24/7 uptime, and safety in hazardous areas against high upfront capital cost, maintenance, and job displacement.',
          'Online banking covers far more than checking balances: standing orders, Direct Debits, faster transfers, freezing lost cards, cheque imaging, loan/mortgage applications, e-statements, and fraud alerts.',
        ],
      },
      questions: [
        {
          id: 'ICT-1.1.3-Q01',
          type: 'mcq',
          difficulty: 'foundation',
          scenario:
            'A furniture retailer launches a smartphone app that uses the phone camera to project a life-sized digital sofa onto the customer’s real living room floor before they buy.',
          prompt: 'Which technology is this retailer using?',
          options: [
            'Payroll automation',
            'Augmented Reality (AR)',
            'Virtual Reality (VR)',
            'Blockchain ledger',
          ],
          correctIndex: 1,
          hint: 'The user can still see their real living room with a digital object overlaid on top.',
          explanation:
            'Augmented Reality (AR) overlays digital imagery onto the live physical world, whereas Virtual Reality (VR) replaces the user’s surroundings with a completely simulated environment.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.3-Q02',
          type: 'matching',
          difficulty: 'core',
          scenario:
            'A college website redesign aims to comply with accessibility best practices for learners with diverse needs.',
          prompt:
            'Match each assistive/accessibility technology to the user need it directly supports.',
          pairs: [
            {
              id: 'p1',
              left: 'Alt text & screen reader',
              right:
                'Reads webpage structure and image descriptions aloud for blind or severely visually impaired users',
            },
            {
              id: 'p2',
              left: 'Closed captions / subtitles',
              right:
                'Displays spoken dialogue and sound cues as text on training videos for deaf or hard-of-hearing learners',
            },
            {
              id: 'p3',
              left: 'Speech-to-text software',
              right:
                'Converts spoken words into typed text for students with motor impairments or severe dyslexia',
            },
            {
              id: 'p4',
              left: 'High-contrast colour themes',
              right:
                'Increases visual separation between text and backgrounds for users with low vision or colour blindness',
            },
          ],
          hint: 'Pair visual impairments with audio/contrast aids, hearing impairments with captions, and motor impairments with voice input.',
          explanation:
            'Inclusive IT design matches specific barriers to targeted assistive tools: screen readers + alt text, captions, speech-to-text, refreshable Braille displays, and contrasting colours.',
          marks: 4,
        },
        {
          id: 'ICT-1.1.3-Q03',
          type: 'categorise',
          difficulty: 'core',
          prompt:
            'Sort each real-world IT feature into Organisational Business Systems or Emerging / Autonomous Technologies.',
          categories: [
            {
              id: 'org',
              label: 'Organisational Systems',
              description: 'Core admin & operations software',
            },
            {
              id: 'emg',
              label: 'Emerging & Autonomous Tech',
              description: 'AI, robotics, IoT & distributed ledgers',
            },
          ],
          items: [
            { id: 'i1', text: 'Management Information System (MIS) dashboards', categoryId: 'org' },
            { id: 'i2', text: 'Automated monthly payroll & payslip system', categoryId: 'org' },
            { id: 'i3', text: 'Electronic school attendance registration', categoryId: 'org' },
            { id: 'i4', text: 'Deep-learning neural network diagnostics', categoryId: 'emg' },
            { id: 'i5', text: 'Blockchain tamper-evident supply ledger', categoryId: 'emg' },
            { id: 'i6', text: 'IoT smart soil-moisture farm sensors', categoryId: 'emg' },
          ],
          hint: 'MIS, payroll, and registration run routine administration; neural networks, Blockchain, and IoT are emerging/autonomous technologies.',
          explanation:
            'Organisations rely on MIS, payroll, and registration systems for daily administration, while AI neural networks, Blockchain, and IoT sensors represent emerging autonomous capabilities.',
          marks: 3,
        },
        {
          id: 'ICT-1.1.3-Q04',
          type: 'fill-blanks',
          difficulty: 'core',
          scenario:
            'A clinic trials an AI-assisted triage tool alongside autonomous surgical equipment.',
          prompt:
            'Complete the summary of expert systems and bionics using the word bank.',
          segments: [
            'An ',
            ' system uses a structured knowledge base and an inference engine of rules to recommend diagnoses like a human specialist. Meanwhile, ',
            ' combines electronics and engineering with the human body—for example, a sensor-controlled prosthetic hand—whereas ',
            ' uses standalone programmable machines to automate factory assembly.',
          ],
          answers: ['expert', 'bionics', 'robotics'],
          wordBank: [
            'expert',
            'bionics',
            'robotics',
            'blended learning',
            'blockchain',
            'payroll',
          ],
          hint: 'Notice the distinction between standalone machines (robotics) and biological integration (bionics).',
          explanation:
            'Expert systems mimic human specialist reasoning via a knowledge base and rule engine; bionics augments biological functions (e.g., prosthetic limbs); robotics deploys autonomous machines.',
          marks: 3,
        },
        {
          id: 'ICT-1.1.3-Q05',
          type: 'multi-select',
          difficulty: 'foundation',
          scenario:
            'A customer switches to online and mobile banking instead of visiting their high-street branch.',
          prompt:
            'Select ALL FOUR services routinely provided by modern online banking platforms.',
          options: [
            'Physically dispensing banknotes directly through a smartphone speaker',
            'Setting up or cancelling Direct Debits and standing orders',
            'Applying for loans, overdrafts, or savings accounts 24/7',
            'Paying in cheques via smartphone camera imaging and downloading e-statements',
            'Temporarily freezing a misplaced debit card and receiving instant fraud alerts',
          ],
          correctIndices: [1, 2, 3, 4],
          hint: 'Four of these are genuine digital banking capabilities; one is physically impossible.',
          explanation:
            'Online banking offers 24/7 management of standing orders, Direct Debits, transfers, card freezes, cheque imaging, e-statements, and credit applications.',
          marks: 2,
        },
        {
          id: 'ICT-1.1.3-Q06',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A secondary school delivers live classroom lessons alongside interactive online quizzes, recorded revision videos, and digital homework submissions via a VLE.',
          prompt:
            'What educational approach combines face-to-face classroom teaching with online digital learning?',
          options: [
            'Blended learning',
            'Modern mail handling',
            'Autonomous robotics',
            'Expert system inference',
          ],
          correctIndex: 0,
          hint: 'It "blends" traditional classroom instruction with online e-learning.',
          explanation:
            'Blended learning combines in-person classroom teaching with digital online activities, letting students revise at their own pace while keeping teacher support.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.3-Q07',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'An arable farm installs wireless soil-moisture and temperature sensors across its fields that automatically trigger irrigation pumps and send alerts to the farmer’s phone.',
          prompt:
            'Which emerging technology concept is illustrated by these interconnected physical farm sensors?',
          options: [
            'Desktop Publishing (DTP)',
            'Virtual Reality (VR)',
            'Refreshable Braille display',
            'Internet of Things (IoT)',
          ],
          correctIndex: 3,
          hint: 'Everyday physical devices embedded with sensors communicating data over the internet.',
          explanation:
            'The Internet of Things (IoT) connects physical devices and sensors to the internet so they can gather data and trigger automated control actions remotely.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.3-Q08',
          type: 'mcq',
          difficulty: 'core',
          scenario:
            'A national courier company uses automated sorting hubs that scan address barcodes/postcodes, route parcels onto conveyor chutes, and update live customer tracking portals.',
          prompt:
            'Which IT service category best describes this automated sorting and parcel-tracking system?',
          options: [
            'Online entertainment streaming',
            'Weather forecasting',
            'Modern mail handling',
            'Bionics',
          ],
          correctIndex: 2,
          hint: 'Postal and courier operators use OCR/barcodes and automated chutes to sort millions of items.',
          explanation:
            'Modern mail handling combines OCR/barcode scanning, automated sorting conveyors, and digital tracking updates to deliver mail faster with fewer misrouted parcels.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.3-Q09',
          type: 'multi-select',
          difficulty: 'exam-challenge',
          scenario:
            'A national weather agency runs supercomputer simulations fed by satellites, radar, and automated weather buoys.',
          prompt:
            'Select ALL THREE genuine benefits of IT-powered weather forecasting and image capture (such as drones).',
          options: [
            'Drones capture high-resolution aerial surveys of storm damage or remote farmland without risking a human pilot',
            'Continuous sensor feeds update predictive models far more accurately than manual barometers alone',
            'Weather IT systems physically prevent hurricanes from forming in the Atlantic',
            'Satellite forecasting eliminates the need for any local sensors on Earth',
            'Early severe-weather warnings help farmers, airlines, and emergency services protect lives and crops',
          ],
          correctIndices: [0, 1, 4],
          hint: 'IT predicts and surveys weather impacts accurately—it cannot control weather formation.',
          explanation:
            'IT weather models combine satellite, radar, and ground-sensor data for early warnings, while drones safely capture aerial imagery of hazardous or vast locations.',
          marks: 2,
        },
        {
          id: 'ICT-1.1.3-Q10',
          type: 'mcq',
          difficulty: 'exam-challenge',
          scenario:
            'A supermarket chain wants to verify that its organic coffee beans came ethically from certified farms and were never altered in transit, sharing a tamper-evident record with suppliers and auditors.',
          prompt:
            'Why is Blockchain particularly well suited to this supply-chain audit requirement?',
          options: [
            'It runs payroll calculations faster than a relational database',
            'It stores transactions in cryptographically linked blocks across a decentralised ledger, making past entries extremely hard to alter secretly',
            'It immerses warehouse workers inside a virtual 3D headset',
            'It compresses product photos into smaller JPEG files for social media',
          ],
          correctIndex: 1,
          hint: 'Think of a distributed, immutable chain of verified records.',
          explanation:
            'Blockchain’s decentralised, cryptographically chained blocks create a transparent, tamper-evident audit trail trusted by multiple independent supply-chain partners.',
          marks: 1,
        },
        {
          id: 'ICT-1.1.3-Q11',
          type: 'short-answer',
          difficulty: 'exam-challenge',
          scenario:
            'A robotics firm installs autonomous robotic welding arms on a car-parts factory production line, replacing several repetitive manual welding stations.',
          prompt:
            'Discuss TWO advantages and TWO disadvantages for the company of introducing autonomous robotics on the production line. (4 marks)',
          placeholder:
            'Give two clear advantages (e.g. 24/7 operation, precision, safety) and two clear disadvantages (e.g. high capital cost, maintenance/downtime, redundancy impact)...',
          modelAnswer:
            'Advantages: (1) Robots can operate 24/7 without fatigue, increasing output and meeting tight deadlines; (2) They weld with consistent millimetre precision and remove humans from hazardous fumes and high heat. Disadvantages: (1) Very high upfront capital cost to purchase, program, and install the robotic arms; (2) Specialist technicians are needed for maintenance, and a breakdown or software fault can halt the entire line (plus potential staff redundancies and retraining costs).',
          markScheme: [
            {
              id: 'ms1',
              point:
                'Advantage 1: Continuous 24/7 operation / faster productivity / no breaks or fatigue',
              keywords: ['24/7', 'fatigue', 'tired', 'faster', 'output', 'productivity', 'breaks', 'continuous'],
              marks: 1,
            },
            {
              id: 'ms2',
              point:
                'Advantage 2: High consistent precision/accuracy OR improved worker safety in hazardous welding conditions',
              keywords: ['precis', 'accura', 'consistent', 'safe', 'hazard', 'danger', 'fume', 'heat', 'quality'],
              marks: 1,
            },
            {
              id: 'ms3',
              point:
                'Disadvantage 1: High initial purchase/installation/programming cost',
              keywords: ['cost', 'expensive', 'capital', 'upfront', 'investment', 'purchase'],
              marks: 1,
            },
            {
              id: 'ms4',
              point:
                'Disadvantage 2: Specialist maintenance / downtime if faults occur OR job displacement / retraining costs / lack of adaptability to unexpected tasks',
              keywords: ['maint', 'break', 'fault', 'downtime', 'redundan', 'job', 'retrain', 'skill', 'adapt'],
              marks: 1,
            },
          ],
          hint: 'Cover two operational wins (speed/24-7, accuracy/safety) and two business risks (cost, maintenance/downtime, or workforce impact).',
          explanation:
            'Balanced WJEC discussions weigh productivity, precision, and hazard removal against high capital investment, specialist maintenance downtime, and workforce retraining/displacement.',
          marks: 4,
        },
      ],
    },
  ],
}
