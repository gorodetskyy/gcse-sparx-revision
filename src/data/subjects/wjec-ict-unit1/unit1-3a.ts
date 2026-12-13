import type { Topic } from '../../../types/quiz'

export const unit1_3_topicsA: Topic[] = [
  // =========================================================================
  // 1.3.1 Risks to information held on computers
  // =========================================================================
  {
    id: 'ict-1.3.1',
    code: '1.3.1',
    title: 'Risks to information held on computers',
    knowledgeCard: {
      summary:
        'Information systems face both accidental risks (human error, hardware failure, fire/flood, misconfigured access levels) and malicious threats: social engineering (phishing, blagging, shouldering), malware (viruses, worms, Trojans, spyware, keyloggers, ransomware, adware, rootkits, bots/DDoS), hacking (White/Grey/Black hat), network attacks (brute force, SQL injection, packet sniffing, DoS), and emerging threats (quantum computing, deepfakes, synthetic identity fraud, cyber-physical attacks).',
      keyTerms: [
        {
          term: 'Social Engineering (Phishing, Blagging, Shouldering)',
          definition:
            'Manipulating humans rather than software to bypass security: Phishing uses fake emails/texts/links to steal credentials; Blagging invents a false pretext/persona (e.g. pretending to be IT support); Shouldering (shoulder surfing) spies over a victim’s shoulder to watch PINs or passwords.',
        },
        {
          term: 'Malware Types',
          definition:
            'Virus (attaches to host file, needs user action to spread); Worm (self-replicates across networks without host file); Trojan horse (disguised as legitimate software); Spyware & Keylogger (secretly record activity/keystrokes); Ransomware (encrypts files and demands payment); Adware (unwanted pop-up ads); Rootkit (hides privileged attacker access); Bot/Botnet (hijacked zombie devices coordinated for DDoS floods).',
        },
        {
          term: 'White, Grey & Black Hat Hackers',
          definition:
            'White hat (authorised ethical penetration testers hired to find flaws); Black hat (malicious criminals breaching systems for theft/damage); Grey hat (break into systems without permission—still illegal—even if they later report flaws without malicious intent).',
        },
        {
          term: 'Network Threats (Brute Force, SQL Injection, DoS/DDoS, Sniffing)',
          definition:
            'Brute force tries millions of password combinations automatically; SQL injection enters malicious SQL commands into an unvalidated web input box to dump or alter a database; DoS/DDoS overwhelms a server with bogus requests to knock it offline; Packet sniffing intercepts unencrypted network traffic.',
        },
        {
          term: 'Emerging Cyber Threats',
          definition:
            'Quantum computing (future ability to break current asymmetric encryption rapidly), Synthetic identity fraud (blending real stolen details with fake data to build fabricated identities), Cyber-physical attacks (hacking industrial controls, power grids, or connected medical devices), and Deepfakes (AI-generated voice/video impersonations used in executive fraud).',
        },
      ],
      examTips: [
        'Know the exact difference between a Virus (requires attaching to a host file/user action) and a Worm (standalone self-replicating malware that spreads automatically across networks).',
        'For SQL Injection prevention, mention sanitising/validating inputs and using parameterised queries.',
        'Don’t forget ACCIDENTAL threats in exam answers: spilt drinks, accidental deletion, hardware failure, natural disasters, and misconfigured user access levels causing unintended disclosure.',
      ],
    },
    questions: [
      {
        id: 'ICT-1.3.1-Q01',
        type: 'matching',
        difficulty: 'foundation',
        scenario:
          'A regional bank trains its customer service staff to recognise common forms of social engineering.',
        prompt:
          'Match each social engineering or access threat to the scenario that illustrates it.',
        pairs: [
          {
            id: 'se1',
            left: 'Phishing',
            right:
              'A fraudulent email mimicking HMRC urges an employee to click a fake link and type their login credentials',
          },
          {
            id: 'se2',
            left: 'Blagging (Pretexting)',
            right:
              'A caller poses as a senior bank IT engineer and pressures a receptionist into reading out a password reset code',
          },
          {
            id: 'se3',
            left: 'Shouldering',
            right:
              'A stranger stands closely behind an accountant at a train-station café watching them type their laptop PIN',
          },
          {
            id: 'se4',
            left: 'Unintended disclosure',
            right:
              'A junior intern accidentally views confidential payroll salaries because IT forgot to restrict folder access levels',
          },
        ],
        hint: 'Phishing uses deceptive messages/links; blagging uses an invented story/persona; shouldering is physical spying over a shoulder.',
        explanation:
          'Social engineering exploits human trust rather than technical code flaws, while overly broad access levels cause accidental unintended disclosure.',
        marks: 4,
      },
      {
        id: 'ICT-1.3.1-Q02',
        type: 'matching',
        difficulty: 'core',
        prompt:
          'Match each type of malware to its defining malicious behaviour.',
        pairs: [
          {
            id: 'mw1',
            left: 'Ransomware',
            right:
              'Encrypts an organisation’s vital files and demands cryptocurrency payment for the decryption key',
          },
          {
            id: 'mw2',
            left: 'Trojan horse',
            right:
              'Disguises itself as a harmless free utility or game to trick the user into installing hidden malicious code',
          },
          {
            id: 'mw3',
            left: 'Worm',
            right:
              'Standalone malware that exploits network vulnerabilities to replicate itself automatically across PCs with no host file',
          },
          {
            id: 'mw4',
            left: 'Rootkit',
            right:
              'Modifies core operating-system files to grant an attacker persistent administrator control while hiding from antivirus scans',
          },
        ],
        hint: 'Ransomware locks files for money; Trojans disguise themselves; Worms self-spread across networks; Rootkits hide deep admin access.',
        explanation:
          'Distinguishing malware families (ransomware, Trojans, worms, viruses, spyware, keyloggers, adware, rootkits, bots) is essential for choosing the right technical defences.',
        marks: 4,
      },
      {
        id: 'ICT-1.3.1-Q03',
        type: 'categorise',
        difficulty: 'core',
        prompt:
          'Sort each cybersecurity scenario into White Hat, Grey Hat, or Black Hat hacking.',
        categories: [
          { id: 'white', label: 'White Hat', description: 'Authorised ethical security testing' },
          { id: 'grey', label: 'Grey Hat', description: 'Unauthorised probing, non-malicious motive' },
          { id: 'black', label: 'Black Hat', description: 'Malicious illegal intrusion for gain/harm' },
        ],
        items: [
          { id: 'i1', text: 'A penetration tester hired by a bank with a signed contract to find website bugs', categoryId: 'white' },
          { id: 'i2', text: 'An in-house security engineer legally auditing hospital firewall rules', categoryId: 'white' },
          { id: 'i3', text: 'An outsider breaks into a council server without permission just to prove a flaw and emails them a tip', categoryId: 'grey' },
          { id: 'i4', text: 'A hobbyist scans and enters a shop’s unprotected admin panel uninvited to leave a warning note', categoryId: 'grey' },
          { id: 'i5', text: 'A criminal gang steals 50,000 customer credit card numbers to sell on the dark web', categoryId: 'black' },
          { id: 'i6', text: 'An attacker deploys ransomware to extort £500,000 from a logistics firm', categoryId: 'black' },
        ],
        hint: 'Key test: Did the organisation give explicit prior permission? Without permission it is illegal (Grey if non-malicious intent, Black if malicious).',
        explanation:
          'Only White Hat hackers act legally with explicit authorisation. Grey Hat hackers lack permission (still breaching the Computer Misuse Act), and Black Hat hackers act maliciously.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.1-Q04',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'An attacker types `admin\' OR \'1\'=\'1` into the login username box of an e-commerce site, bypassing authentication and viewing the entire customer table.',
        prompt: 'Which network/web attack technique has been exploited?',
        options: [
          'SQL injection',
          'Brute-force attack',
          'DDoS botnet flood',
          'Keylogger spyware',
        ],
        correctIndex: 0,
        hint: 'Look at the malicious database query logic injected into the login input field.',
        explanation:
          'SQL injection enters specially crafted SQL statements into poorly validated input boxes so the backend database executes unintended commands.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.1-Q05',
        type: 'fill-blanks',
        difficulty: 'core',
        scenario:
          'During Black Friday sales, a supermarket’s online grocery portal suddenly crashes under 4 million fake page requests per second sent from thousands of hijacked home routers.',
        prompt:
          'Complete the explanation of this attack using the word bank.',
        segments: [
          'Hackers infected thousands of insecure smart devices with malware to turn them into remotely controlled ',
          ', forming a giant ',
          '. They commanded the network to flood the supermarket’s web server simultaneously in a ',
          ' attack, blocking legitimate shoppers from accessing the site.',
        ],
        answers: ['bots', 'botnet', 'DDoS'],
        wordBank: [
          'bots',
          'botnet',
          'DDoS',
          'SQL injection',
          'adware',
          'shouldering',
        ],
        hint: 'Individual zombie machines form a coordinated network used for a Distributed Denial of Service.',
        explanation:
          'Hijacked devices ("bots") are grouped into a botnet to overwhelm a target server’s bandwidth/CPU in a Distributed Denial of Service (DDoS) attack.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.1-Q06',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A finance clerk receives a video call that looks and sounds exactly like the company CEO urgently demanding a £45,000 wire transfer to a new overseas account.',
        prompt: 'Which emerging threat is being used to deceive the finance clerk?',
        options: [
          'AI deepfake impersonation',
          'Quantum decryption',
          'Adware pop-up injection',
          'Accidental hardware failure',
        ],
        correctIndex: 0,
        hint: 'Generative AI synthesises realistic fake video and cloned voice audio.',
        explanation:
          'Deepfake technology uses AI to clone executives’ voices and faces in real-time video/audio calls, supercharging blagging and wire-transfer fraud.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.1-Q07',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'Malicious software secretly installed on a shared computer records every character typed on the keyboard—including online banking passwords—and emails the log to an attacker.',
        prompt: 'Which specific subtype of spyware is described here?',
        options: [
          'Keylogger',
          'Adware',
          'Worm',
          'Firewall',
        ],
        correctIndex: 0,
        hint: 'It literally logs every keystroke.',
        explanation:
          'A keylogger is spyware that silently captures keystrokes to steal usernames, passwords, PINs, and confidential messages.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.1-Q08',
        type: 'multi-select',
        difficulty: 'core',
        prompt:
          'Select ALL THREE examples of ACCIDENTAL (non-malicious) threats to data held on an organisation’s computers.',
        options: [
          'An employee accidentally deleting an entire shared customer spreadsheet without a backup',
          'A burst water pipe or electrical surge destroying an unprotected server room',
          'A hard drive mechanically failing due to age and wear',
          'A black-hat hacker running a brute-force script against an admin login',
          'A criminal gang launching ransomware via a phishing attachment',
        ],
        correctIndices: [0, 1, 2],
        hint: 'Distinguish unintentional human mistakes, hardware faults, and physical disasters from deliberate cyberattacks.',
        explanation:
          'Accidental data loss includes human error (deletion/spills), natural/environmental damage (fire/flood/power surge), and hardware failure—all requiring backups and disaster recovery plans.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.1-Q09',
        type: 'mcq',
        difficulty: 'exam-challenge',
        scenario:
          'Cybercriminals combine a real child’s stolen National Insurance / identity number with a fabricated name, fake address, and fictitious date of birth to pass bank credit checks and open fraudulent loan accounts.',
        prompt: 'What emerging threat is described in this banking scenario?',
        options: [
          'Synthetic identity fraud',
          'Cyber-physical attack',
          'Packet sniffing',
          'Shouldering',
        ],
        correctIndex: 0,
        hint: 'It synthesises a brand-new persona by splicing real stolen fragments with invented details.',
        explanation:
          'Synthetic identity fraud blends genuine stolen identifiers with fake details to build a brand-new "Frankenstein" identity that is harder for banks to spot than classic identity theft.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.1-Q10',
        type: 'mcq',
        difficulty: 'exam-challenge',
        scenario:
          'Security researchers warn that future large-scale quantum computers could break today’s widely used RSA public-key encryption in hours, threatening long-term encrypted government and hospital archives.',
        prompt:
          'Why do cybersecurity teams also worry about "harvest now, decrypt later" attacks linked to quantum computing?',
        options: [
          'Attackers can steal encrypted sensitive files today and store them until quantum computers become strong enough to decrypt them',
          'Quantum computers physically melt Ethernet switches inside server rooms',
          'Quantum computers automatically force users to disable spam filters',
          'Quantum computing removes the need for internet protocols',
        ],
        correctIndex: 0,
        hint: 'Data stolen while encrypted today stays confidential only as long as the encryption remains unbreakable.',
        explanation:
          'Long-lived secrets (like medical or defence archives) stolen in encrypted form today could be decrypted once powerful quantum machines mature, motivating post-quantum cryptography.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.1-Q11',
        type: 'short-answer',
        difficulty: 'exam-challenge',
        scenario:
          'A regional water utility connects its chemical-dosing pumps and remote pressure valves to an online management dashboard. Meanwhile, office staff handle dozens of supplier emails daily.',
        prompt:
          'Explain what a cyber-physical attack is in the context of this water utility (2 marks), and describe TWO practical ways the utility can reduce the risk of staff falling for phishing or blagging attacks (2 marks). (4 marks)',
        placeholder:
          'Define cyber-physical attack linked to the water pumps/valves, then give two specific staff/technical anti-social-engineering defences...',
        modelAnswer:
          'A cyber-physical attack occurs when hackers breach digital IT/network systems to manipulate real-world physical machinery—here, altering chemical dosing levels or shutting down pressure valves, threatening public drinking-water safety and physical infrastructure. To prevent phishing and blagging: (1) Run regular staff security awareness training and simulated phishing tests so staff inspect sender addresses, never click suspicious links, and independently verify urgent caller requests via an official callback number; (2) Enforce Multi-Factor Authentication (MFA) and strict email filtering/spam scanners so even a stolen password cannot easily grant access.',
        markScheme: [
          {
            id: 'ms1',
            point:
              'Defines cyber-physical attack: digital/cyber intrusion that manipulates or damages real-world physical equipment/infrastructure',
            keywords: ['physical', 'real-world', 'machinery', 'hardware', 'equipment', 'control', 'infrastructure'],
            marks: 1,
          },
          {
            id: 'ms2',
            point:
              'Applies cyber-physical impact directly to the water utility (e.g., tampering with chemical dosing pumps, water contamination, or shutting off supply valves)',
            keywords: ['water', 'chemical', 'pump', 'valve', 'contaminat', 'supply', 'safety'],
            marks: 1,
          },
          {
            id: 'ms3',
            point:
              'Prevention 1: Staff training / simulated phishing / checking sender URLs / callback verification policy to defeat blagging',
            keywords: ['train', 'educat', 'check', 'verify', 'callback', 'url', 'sender', 'awareness'],
            marks: 1,
          },
          {
            id: 'ms4',
            point:
              'Prevention 2: Technical barrier such as MFA / 2FA, spam & phishing email filters, or least-privilege access levels',
            keywords: ['mfa', '2fa', 'two-factor', 'multi-factor', 'filter', 'spam', 'access level', 'anti-malware'],
            marks: 1,
          },
        ],
        hint: 'Link digital hacking → physical water pumps/chemicals, then pair human training/verification procedures with technical barriers (MFA/email filtering).',
        explanation:
          'Cyber-physical attacks turn digital compromises into real-world physical harm; layered social-engineering defences combine human verification habits with MFA and email filtering.',
        marks: 4,
      },
    ],
  },

  // =========================================================================
  // 1.3.2 Impact of data loss, theft or manipulation
  // =========================================================================
  {
    id: 'ict-1.3.2',
    code: '1.3.2',
    title: 'Impact of data loss, theft or manipulation',
    knowledgeCard: {
      summary:
        'When data is lost, stolen, or tampered with, organisations suffer severe knock-on consequences across six exam areas: Financial costs, Moral & Legal penalties, Data Manipulation hazards, Loss of Service, Loss of Intellectual Property (IP), and long-term Loss of Reputation.',
      keyTerms: [
        {
          term: 'Financial Impacts',
          definition:
            'Direct lost sales during downtime, expensive forensic IT recovery & overtime staff wages, ICO/GDPR regulatory fines (up to £17.5m or 4% of global turnover), and victim compensation payouts.',
        },
        {
          term: 'Moral & Legal Impacts',
          definition:
            'Prosecution or enforcement notices under GDPR / Data Protection Act for failing to safeguard personal data; victims exposed to identity theft, distress, or blackmail; rival firms gaining unfair competitor advantage from leaked bids/prices.',
        },
        {
          term: 'Data Manipulation',
          definition:
            'Unauthorised alteration of records (rather than mere copying/deletion)—e.g., changing hospital blood-type records, diverting payroll bank accounts, or falsifying exam grades—leading to dangerous or fraudulent decisions.',
        },
        {
          term: 'Loss of Service',
          definition:
            'Critical systems forced offline (e.g. cancelled hospital operations, supermarket tills unable to process payments, grounded flights), halting operations and revenue.',
        },
        {
          term: 'Loss of Intellectual Property (IP)',
          definition:
            'Theft of proprietary CAD blueprints, source code, pharmaceutical formulas, or product prototypes—wiping out years of R&D investment if rivals launch counterfeit clones first.',
        },
        {
          term: 'Loss of Reputation',
          definition:
            'Negative media headlines erode customer, supplier, and investor trust, causing long-term customer churn and share-price drops long after systems are restored.',
        },
      ],
      examTips: [
        'Always split "Financial impact" into concrete sub-costs for full marks: (1) lost sales/orders during downtime, (2) IT recovery & staff overtime wages, (3) regulatory GDPR/ICO fines, and (4) customer compensation.',
        'Explain why DATA MANIPULATION can be even more dangerous than simple data deletion: deleted files are noticed immediately, whereas silently altered medical dosages or financial ledgers cause hidden ongoing harm.',
      ],
    },
    questions: [
      {
        id: 'ICT-1.3.2-Q01',
        type: 'matching',
        difficulty: 'foundation',
        scenario:
          'A major UK airline suffers a cyberattack affecting booking servers, customer passports, and new aircraft fuel-efficiency software.',
        prompt:
          'Match each impact category to the exact consequence experienced by the airline.',
        pairs: [
          {
            id: 'im1',
            left: 'Loss of service',
            right:
              'Check-in kiosks and online booking go offline for 18 hours, forcing dozens of flight cancellations',
          },
          {
            id: 'im2',
            left: 'Loss of intellectual property',
            right:
              'Hackers steal proprietary fuel-optimisation algorithms developed over 5 years and sell them to a rival carrier',
          },
          {
            id: 'im3',
            left: 'Legal / regulatory impact',
            right:
              'The Information Commissioner’s Office (ICO) issues a multi-million-pound fine under GDPR for storing unencrypted passport data',
          },
          {
            id: 'im4',
            left: 'Loss of reputation',
            right:
              'Front-page news coverage causes loyal frequent flyers to switch permanently to competing airlines',
          },
        ],
        hint: 'Match operational downtime (service), stolen R&D secrets (IP), GDPR/ICO penalties (legal), and lost customer trust (reputation).',
        explanation:
          'A single security incident often cascades across service availability, IP theft, legal fines, and long-term brand reputation.',
        marks: 4,
      },
      {
        id: 'ICT-1.3.2-Q02',
        type: 'multi-select',
        difficulty: 'core',
        scenario:
          'An online supermarket suffers a ransomware attack and customer database leak lasting three days.',
        prompt:
          'Select ALL FOUR distinct FINANCIAL costs this supermarket is likely to incur.',
        options: [
          'Lost online grocery sales while the checkout website is offline',
          'Costs of hiring forensic cybersecurity specialists and paying staff overtime to rebuild data',
          'Regulatory fines from the ICO under GDPR/Data Protection law',
          'Compensation payouts to affected shoppers whose card/personal details were leaked',
          'Automatic doubling of the supermarket’s annual profit margin',
        ],
        correctIndices: [0, 1, 2, 3],
        hint: 'WJEC financial impact breaks down into lost revenue, recovery/wages, regulatory fines, and compensation.',
        explanation:
          'Data breaches hit finances four ways: immediate lost sales, technical recovery & staff wages, statutory regulatory fines, and victim compensation claims.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.2-Q03',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'An insider secretly modifies an engineering firm’s payroll database so that £3,500 of supplier invoice payments are redirected to a personal bank account each month.',
        prompt:
          'Which specific type of data compromise has taken place?',
        options: [
          'Data manipulation',
          'Accidental hardware wear',
          'Lossless compression',
          'Natural disaster loss',
        ],
        correctIndex: 0,
        hint: 'Existing records were deliberately altered rather than deleted or copied.',
        explanation:
          'Data manipulation occurs when records are unauthorisedly edited or falsified—often remaining hidden far longer than outright deletion.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.2-Q04',
        type: 'categorise',
        difficulty: 'core',
        prompt:
          'Sort each real-world consequence of a breach into Direct Financial/Operational Impact or Legal/Moral/Reputational Impact.',
        categories: [
          {
            id: 'fin',
            label: 'Financial & Operational',
            description: 'Costs, downtime & lost R&D',
          },
          {
            id: 'leg',
            label: 'Legal, Moral & Reputational',
            description: 'Lawsuits, ethics, blackmail & trust',
          },
        ],
        items: [
          { id: 'i1', text: 'Overtime wages paid to IT staff restoring backups', categoryId: 'fin' },
          { id: 'i2', text: 'E-commerce website unable to process orders for 48 hours', categoryId: 'fin' },
          { id: 'i3', text: 'Theft of patented robotics designs before product launch', categoryId: 'fin' },
          { id: 'i4', text: 'Prosecution and statutory fines under GDPR / DPA', categoryId: 'leg' },
          { id: 'i5', text: 'Criminals blackmailing patients by threatening to publish medical notes', categoryId: 'leg' },
          { id: 'i6', text: 'Long-term collapse in public trust and negative press reviews', categoryId: 'leg' },
        ],
        hint: 'Separate operational/cost/IP losses from legal prosecution, moral distress/blackmail, and public reputation.',
        explanation:
          'Organisations must assess both tangible operational/financial losses and intangible legal, moral, and reputational fallout.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.2-Q05',
        type: 'fill-blanks',
        difficulty: 'core',
        scenario:
          'A private clinic fails to patch a known vulnerability and criminals steal sensitive mental-health therapy notes.',
        prompt:
          'Complete the analysis of the moral, legal, and reputational impacts.',
        segments: [
          'Attackers may use stolen sensitive health records for ',
          ', threatening to leak private notes unless victims pay. Legally, the clinic faces investigation and heavy fines under ',
          ' for failing to keep personal data secure, while negative news stories cause lasting loss of ',
          ' as prospective patients choose rival clinics.',
        ],
        answers: ['blackmail', 'GDPR', 'reputation'],
        wordBank: [
          'blackmail',
          'GDPR',
          'reputation',
          'packet switching',
          'encoding',
          'defragmentation',
        ],
        hint: 'Think of extorting victims with private secrets, UK data protection law, and public brand trust.',
        explanation:
          'Sensitive healthcare leaks expose victims to distress and blackmail, trigger severe GDPR legal action, and permanently harm organisational reputation.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.2-Q06',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A rival company bribes a disgruntled employee to copy a construction firm’s confidential tender pricing spreadsheet right before a £10 million council contract auction.',
        prompt:
          'Which specific impact best describes how the victim company is harmed?',
        options: [
          'Competitor advantage (the rival undercuts the bid using stolen confidential pricing)',
          'Loss of network bandwidth',
          'Data compression failure',
          'Hardware obsolescence',
        ],
        correctIndex: 0,
        hint: 'Knowing a rival’s exact sealed bid lets a competitor beat it unfairly.',
        explanation:
          'Stolen commercial quotes, supplier lists, or marketing plans hand competitors an unfair advantage, costing the breached firm major contracts.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.2-Q07',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A ransomware infection locks an NHS hospital’s digital appointment and X-ray archive systems overnight.',
        prompt:
          'Which immediate impact poses the greatest direct risk to patient wellbeing?',
        options: [
          'Loss of service — clinicians cannot view medical histories or scans, forcing cancelled operations and delayed emergency care',
          'Slightly higher toner costs for office printers',
          'Loss of social-media followers on the hospital’s public page',
          'Slower mouse cursor speed on reception PCs',
        ],
        correctIndex: 0,
        hint: 'Think about what happens on wards when clinical IT systems go completely offline.',
        explanation:
          'In healthcare, loss of service directly delays life-critical diagnostics, prescriptions, and operations—demonstrating why availability is vital.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.2-Q08',
        type: 'mcq',
        difficulty: 'exam-challenge',
        scenario:
          'A biotech start-up invests £4 million over three years developing an original enzyme formula stored on an unencrypted shared folder. Hackers copy the formula without deleting it.',
        prompt:
          'Why is this incident still catastrophic even though zero files were deleted and the start-up’s servers kept running?',
        options: [
          'Loss of intellectual property (IP) allows competitors to manufacture and sell the discovery without paying the £4m R&D cost, destroying the start-up’s market edge',
          'Copying a file automatically corrupts the original file via lossy compression',
          'The start-up can no longer send emails over SMTP',
          'Copying data physically damages the SSD flash cells',
        ],
        correctIndex: 0,
        hint: 'Confidentiality was breached—what happens when rivals get your £4m secret formula for free?',
        explanation:
          'IP theft destroys competitive advantage and R&D return even when the original files remain untouched and operational.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.2-Q09',
        type: 'multi-select',
        difficulty: 'core',
        prompt:
          'Select ALL THREE reasons why subtle DATA MANIPULATION (silently changing database values) can be especially hazardous for a hospital or bank.',
        options: [
          'Staff may not notice altered figures immediately, causing ongoing wrong medical dosages or fraudulent payouts',
          'Corrupted records can propagate silently into daily backups, overwriting clean historical copies',
          'Audit trails and financial statements become untrustworthy, requiring costly manual verification',
          'Manipulated numbers automatically turn monitors black immediately',
          'Data manipulation reduces file size by 90%',
        ],
        correctIndices: [0, 1, 2],
        hint: 'Think of silent bad decisions, poisoned backups, and costly manual audits.',
        explanation:
          'Unlike obvious deletions or ransomware lock screens, silent data manipulation poisons decisions and backups before anyone detects the tampering.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.2-Q10',
        type: 'short-answer',
        difficulty: 'exam-challenge',
        scenario:
          'An independent online craft retailer holding 18,000 customer names, home addresses, and order histories suffers a database breach because an outdated web plugin was exploited. News of the leak spreads on local radio and social media.',
        prompt:
          'Analyse THREE distinct impacts of this data breach on the craft retailer (covering financial, legal, and reputational consequences). (6 marks)',
        placeholder:
          'Write three clear developed paragraphs: (1) Financial impact, (2) Legal/GDPR impact, (3) Reputational impact linked to the craft retailer...',
        modelAnswer:
          '1. Financial impact: The retailer must pay IT specialists to patch the website and recover clean systems, loses online sales during any shutdown, and may face compensation claims from affected shoppers—potentially threatening a small business’s survival. 2. Legal impact: Because personal data of 18,000 customers was exposed due to unpatched software, the retailer risks investigation and substantial regulatory fines from the ICO for breaching GDPR/Data Protection security principles. 3. Reputational impact: Negative local radio and social-media publicity erodes customer trust; existing shoppers may stop ordering and negative reviews deter new buyers, reducing long-term revenue even after the site is fixed.',
        markScheme: [
          {
            id: 'ms1',
            point: 'Financial impact identified (lost sales, IT recovery/staff costs, or customer compensation)',
            keywords: ['financial', 'cost', 'sales', 'money', 'recovery', 'compensation', 'revenue'],
            marks: 1,
          },
          {
            id: 'ms2',
            point: 'Financial impact developed in context of the small craft retailer (e.g., cashflow strain / hiring specialists to fix plugin)',
            keywords: ['craft', 'small', 'specialist', 'downtime', 'offline', 'afford', 'closure'],
            marks: 1,
          },
          {
            id: 'ms3',
            point: 'Legal impact identified (breach of GDPR / Data Protection Act / ICO investigation)',
            keywords: ['gdpr', 'data protection', 'legal', 'ico', 'law', 'prosecut'],
            marks: 1,
          },
          {
            id: 'ms4',
            point: 'Legal impact developed (regulatory fines / mandatory breach notification for exposing 18,000 personal records)',
            keywords: ['fine', 'penalt', '18,000', 'personal', 'unpatched', 'secure', 'report'],
            marks: 1,
          },
          {
            id: 'ms5',
            point: 'Reputational impact identified (loss of customer trust / bad publicity on radio & social media)',
            keywords: ['reputation', 'trust', 'image', 'publicity', 'radio', 'social media', 'reviews'],
            marks: 1,
          },
          {
            id: 'ms6',
            point: 'Reputational impact developed (customers switch to competitors / long-term drop in repeat orders)',
            keywords: ['competitor', 'switch', 'lose customer', 'loyal', 'long-term', 'repeat', 'order'],
            marks: 1,
          },
        ],
        hint: 'For a 6-mark WJEC question, make THREE distinct points (Financial, Legal, Reputational) and develop EACH point with its specific business consequence.',
        explanation:
          'Top-band 6-mark answers identify each impact category AND clearly explain how it hurts the specific organisation described in the scenario.',
        marks: 6,
      },
    ],
  },

  // =========================================================================
  // 1.3.3 Methods used to protect information
  // =========================================================================
  {
    id: 'ict-1.3.3',
    code: '1.3.3',
    title: 'Methods used to protect information',
    knowledgeCard: {
      summary:
        'Effective cybersecurity uses defence-in-depth across four pillars: Logical (software/network) protection, Physical security, Organisational Security Policies (AUP, training, Disaster Recovery Plans), and Confidential Computing protecting data at rest, in transit, and in use.',
      keyTerms: [
        {
          term: 'Logical Protection',
          definition:
            'Software-level controls: role-based access levels (least privilege), strong passwords & Multi-Factor Authentication (MFA), firewalls, anti-malware scanners, regular OS/software security updates (patching), and encryption.',
        },
        {
          term: 'Encryption (Plaintext → Ciphertext + Key)',
          definition:
            'Scrambling readable plaintext using a mathematical algorithm and cryptographic key into unreadable ciphertext so unauthorised interceptors cannot read stolen files without the decryption key.',
        },
        {
          term: 'Physical Protection',
          definition:
            'Tangible real-world barriers protecting hardware: locked server rooms, biometric/RFID door entry, CCTV, security guards, intruder alarms, safe hardware placement (raised off flood-prone floors, cable locks, privacy screen filters), and off-site/fireproof backups.',
        },
        {
          term: 'Security Policies & Training',
          definition:
            'Acceptable Use Policy (AUP — defines permitted staff/student IT behaviour and sanctions), ongoing staff cybersecurity training, and Disaster Recovery Plan (DRP — BEFORE phase: backups, risk audits, testing, failovers; DURING phase: incident containment, switching to backup site/restoring data, stakeholder communication).',
        },
        {
          term: 'Confidential Computing (Three Data States)',
          definition:
            'Data at rest (stored on disks/databases — protected by full-disk encryption), Data in transit (travelling over networks — protected by TLS/HTTPS/VPN), and Data in use (actively processed in RAM/CPU — protected by Confidential Computing hardware-isolated Trusted Execution Enclaves).',
        },
      ],
      examTips: [
        'Always separate LOGICAL controls (passwords, MFA, firewalls, encryption, access levels, updates) from PHYSICAL controls (locks, CCTV, biometrics on doors, alarms, safe room placement, guards).',
        'Know both phases of a Disaster Recovery Plan (DRP): BEFORE a disaster (regular tested off-site backups, UPS/generators, failover plans, staff drills) and DURING/AFTER (activating contingency site, restoring backups, notifying ICO/customers).',
        'Confidential Computing is specifically about protecting data IN USE (inside RAM/CPU enclaves), complementing encryption at rest and in transit.',
      ],
    },
    questions: [
      {
        id: 'ICT-1.3.3-Q01',
        type: 'categorise',
        difficulty: 'foundation',
        prompt:
          'Sort each security safeguard into Logical Protection, Physical Protection, or Organisational Policy.',
        categories: [
          { id: 'log', label: 'Logical Protection', description: 'Software & digital controls' },
          { id: 'phy', label: 'Physical Protection', description: 'Locks, cameras & hardware safety' },
          { id: 'pol', label: 'Policies & Procedures', description: 'Rules, training & DRP' },
        ],
        items: [
          { id: 'i1', text: 'Multi-Factor Authentication (MFA) and firewalls', categoryId: 'log' },
          { id: 'i2', text: 'Disk encryption and automatic security patches', categoryId: 'log' },
          { id: 'i3', text: 'Biometric server-room door lock and CCTV cameras', categoryId: 'phy' },
          { id: 'i4', text: 'Keeping servers above ground-floor flood zones with alarms', categoryId: 'phy' },
          { id: 'i5', text: 'Acceptable Use Policy (AUP) signed by staff', categoryId: 'pol' },
          { id: 'i6', text: 'Tested Disaster Recovery Plan (DRP) & staff phishing drills', categoryId: 'pol' },
        ],
        hint: 'Digital software controls = Logical; tangible building/hardware security = Physical; human rules & contingency plans = Policy.',
        explanation:
          'Combining logical, physical, and policy controls creates layered defence-in-depth so no single failure compromises organisational information.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.3-Q02',
        type: 'fill-blanks',
        difficulty: 'foundation',
        prompt:
          'Complete the explanation of how encryption protects sensitive files.',
        segments: [
          'Encryption converts readable ',
          ' into scrambled, unreadable ',
          ' using a mathematical algorithm and a secret cryptographic ',
          '. Even if a laptop is stolen, an attacker cannot make sense of the encrypted database without authorised decryption.',
        ],
        answers: ['plaintext', 'ciphertext', 'key'],
        wordBank: [
          'plaintext',
          'ciphertext',
          'key',
          'firewall',
          'backup',
          'protocol',
        ],
        hint: 'Readable original text → scrambled text → secret value needed to unlock it.',
        explanation:
          'Encryption transforms plaintext into ciphertext using a key; without the matching decryption key, intercepted or stolen data remains unreadable.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.3-Q03',
        type: 'matching',
        difficulty: 'core',
        scenario:
          'A fintech bank implements modern data protection across all three states of customer data, including Confidential Computing.',
        prompt:
          'Match each data state to the protection method designed specifically for it.',
        pairs: [
          {
            id: 'cc1',
            left: 'Data at rest',
            right:
              'Full-disk and database encryption securing files stored on SSDs, servers, and backup drives',
          },
          {
            id: 'cc2',
            left: 'Data in transit',
            right:
              'HTTPS (TLS) and encrypted VPN tunnels securing packets moving across networks and the internet',
          },
          {
            id: 'cc3',
            left: 'Data in use',
            right:
              'Confidential Computing hardware-based Trusted Execution Environments (enclaves) isolating active RAM/CPU processing',
          },
        ],
        hint: 'At rest = stored on disk; In transit = travelling across networks; In use = actively processed in memory/CPU.',
        explanation:
          'Traditional encryption protects data at rest and in transit; Confidential Computing closes the final gap by shielding data in use inside hardware-isolated CPU enclaves.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.3-Q04',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A hospital configures its electronic records system so receptionists can view/edit appointment slots, nurses can update ward notes, and only senior doctors can prescribe controlled drugs.',
        prompt: 'Which logical security control is the hospital enforcing?',
        options: [
          'Role-based access levels (principle of least privilege)',
          'Disk defragmentation',
          'Acceptable Use Policy alone',
          'Physical perimeter CCTV',
        ],
        correctIndex: 0,
        hint: 'Each user role receives only the permissions required for their specific job.',
        explanation:
          'Access levels restrict users to the minimum read/write permissions needed for their role, limiting accidental disclosure and containing damage if one account is compromised.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.3-Q05',
        type: 'categorise',
        difficulty: 'core',
        scenario:
          'An insurance company writes a formal Disaster Recovery Plan (DRP) to prepare for major fires, floods, or ransomware outbreaks.',
        prompt:
          'Sort each DRP action into the BEFORE Disaster (Preparation) phase or the DURING / AFTER Disaster (Response) phase.',
        categories: [
          { id: 'before', label: 'Before Disaster (Preparation)', description: 'Preventive readiness & backups' },
          { id: 'during', label: 'During / After (Response)', description: 'Live recovery & containment' },
        ],
        items: [
          { id: 'i1', text: 'Scheduling automated encrypted off-site/cloud backups and testing restores', categoryId: 'before' },
          { id: 'i2', text: 'Conducting risk assessments and assigning clear emergency staff roles', categoryId: 'before' },
          { id: 'i3', text: 'Maintaining Uninterruptible Power Supplies (UPS) and standby failover servers', categoryId: 'before' },
          { id: 'i4', text: 'Isolating infected network segments to halt ransomware spread immediately', categoryId: 'during' },
          { id: 'i5', text: 'Switching live operations to the backup site and restoring verified backups', categoryId: 'during' },
          { id: 'i6', text: 'Notifying customers, regulators (ICO), and running a post-incident review', categoryId: 'during' },
        ],
        hint: 'Ask: Does this happen routinely on a normal working day (Before), or once an actual emergency hits (During/After)?',
        explanation:
          'A thorough Disaster Recovery Plan separates proactive readiness (backups, failover kit, drills) from live crisis response (containment, restoration, communications).',
        marks: 3,
      },
      {
        id: 'ICT-1.3.3-Q06',
        type: 'multi-select',
        difficulty: 'foundation',
        prompt:
          'Select ALL THREE practices that make a staff login password strong and resistant to brute-force or dictionary attacks.',
        options: [
          'Long length (12+ characters or three random words) mixing uppercase, lowercase, numbers, and symbols',
          'Unique password per service—never reused across personal and work accounts',
          'Paired with Multi-Factor Authentication (MFA) such as an authenticator app code or hardware key',
          'Using the employee’s surname and birth year so it is easy to remember',
          'Writing the password on a sticky note attached to the office monitor',
        ],
        correctIndices: [0, 1, 2],
        hint: 'Length/complexity, uniqueness across accounts, and MFA dramatically raise security.',
        explanation:
          'Strong unique passphrases combined with MFA defeat credential stuffing and brute-force attacks far better than short reused passwords.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.3-Q07',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A school asks all pupils and teachers to sign a document at the start of term setting clear rules on prohibited websites, USB drives, respectful messaging, password secrecy, and consequences for misuse.',
        prompt: 'What is this formal organisational document called?',
        options: [
          'Acceptable Use Policy (AUP)',
          'Data Compression Protocol',
          'Hardware Asset Register',
          'Software Source Licence',
        ],
        correctIndex: 0,
        hint: 'It specifies what counts as "acceptable use" of the school’s IT systems.',
        explanation:
          'An Acceptable Use Policy (AUP) establishes clear legal and behavioural expectations for using organisational IT systems and outlines disciplinary actions for breaches.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.3-Q08',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'An independent pharmacy kept its daily backup external hard drive sitting right on top of the main office server. When a nighttime fire destroyed the office, both the server and the backup drive were lost.',
        prompt:
          'What critical backup best practice did the pharmacy fail to follow?',
        options: [
          'Storing an encrypted copy off-site (or in remote cloud storage) separate from the primary premises',
          'Formatting the backup drive every hour with lossy compression',
          'Keeping the server room doors unlocked for faster ventilation',
          'Turning off the office firewall during backups',
        ],
        correctIndex: 0,
        hint: 'If both primary and backup live in the same room, a single fire or theft destroys both.',
        explanation:
          'Follow the 3-2-1 backup principle: always retain at least one encrypted backup copy off-site (or in immutable cloud storage) to survive local fires, floods, or theft.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.3-Q09',
        type: 'mcq',
        difficulty: 'core',
        prompt:
          'Why is applying regular operating-system and application software updates (patching) one of the most important logical security controls?',
        options: [
          'Security patches fix newly discovered software vulnerabilities before attackers can exploit them to install malware or steal data',
          'Updates physically lock the server room door automatically',
          'Updates replace all HDDs with SSDs remotely',
          'Updates eliminate the need for backups or strong passwords',
        ],
        correctIndex: 0,
        hint: 'Remember how ransomware worms often spread via unpatched OS security holes.',
        explanation:
          'Software updates patch known security bugs ("vulnerabilities") that automated worms and ransomware actively scan the internet to exploit.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.3-Q10',
        type: 'multi-select',
        difficulty: 'core',
        scenario:
          'A university data centre stores sensitive research datasets and student records on rack-mounted servers.',
        prompt:
          'Select ALL THREE PHYSICAL security measures suitable for protecting this server room.',
        options: [
          'Biometric or keycard access locks restricted solely to authorised IT technicians',
          '24/7 CCTV monitoring, motion intruder alarms, and staffed campus security',
          'Locating servers in an upper-floor fire-suppressed room away from basement flood risks',
          'Running SQL parameterised queries in the student portal',
          'Enabling browser HTTPS padlock icons',
        ],
        correctIndices: [0, 1, 2],
        hint: 'Focus strictly on tangible physical controls protecting buildings and hardware.',
        explanation:
          'Biometric/keycard doors, CCTV/alarms/guards, and flood/fire-safe server rooms are physical controls; SQL query checks and HTTPS are logical controls.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.3-Q11',
        type: 'short-answer',
        difficulty: 'exam-challenge',
        scenario:
          'A community hospital’s mobile district nurses carry laptops containing patient visit schedules and treatment histories while driving between homes.',
        prompt:
          'Recommend TWO logical protection methods and TWO physical/policy protection methods to keep patient data safe if a nurse’s laptop is lost or stolen, explaining how each protects the data. (4 marks)',
        placeholder:
          'Give two logical safeguards (e.g. full-disk encryption, MFA/strong passwords) and two physical/policy safeguards (e.g. locked boot/cable lock, AUP/staff training)...',
        modelAnswer:
          'Logical: (1) Full-disk encryption scrambles all stored patient records into unreadable ciphertext so a thief cannot read the SSD even if removed from the laptop; (2) Multi-Factor Authentication (MFA) and strong passwords prevent an unauthorised person from logging into the hospital system or email. Physical/Policy: (3) Physical security policy requiring laptops to be locked out of sight in a locked car boot or secured room (never left unattended on seats) plus privacy screen filters to block shouldering; (4) Clear Acceptable Use Policy and staff training so nurses report a lost device immediately, enabling IT to trigger a remote wipe.',
        markScheme: [
          {
            id: 'ms1',
            point:
              'Logical #1: Full-disk / file encryption explained (turns data into unreadable ciphertext without the key if stolen)',
            keywords: ['encrypt', 'ciphertext', 'unreadable', 'scramble', 'key'],
            marks: 1,
          },
          {
            id: 'ms2',
            point:
              'Logical #2: Strong passwords / MFA / access levels / remote wipe / up-to-date anti-malware explained',
            keywords: ['mfa', '2fa', 'password', 'biometric', 'access level', 'remote wipe', 'firewall', 'update'],
            marks: 1,
          },
          {
            id: 'ms3',
            point:
              'Physical #1: Securing hardware physically (locked car boot / locked cabinet / cable lock / privacy screen filter / not leaving unattended)',
            keywords: ['lock', 'boot', 'unattended', 'cable', 'privacy screen', 'cabinet', 'physical', 'cctv'],
            marks: 1,
          },
          {
            id: 'ms4',
            point:
              'Policy / Physical #2: Acceptable Use Policy (AUP), staff training, or incident-reporting procedure (or automated encrypted cloud backup so patient data isn’t permanently lost)',
            keywords: ['policy', 'aup', 'train', 'report', 'backup', 'procedure', 'disaster'],
            marks: 1,
          },
        ],
        hint: 'Pair two software controls (encryption + MFA/passwords) with two tangible physical/policy habits (locked storage/privacy filters + AUP/reporting/backups).',
        explanation:
          'Mobile healthcare devices need layered logical (encryption, MFA) and physical/policy (safe stowage, AUP reporting, backups) protections.',
        marks: 4,
      },
    ],
  },

  // =========================================================================
  // 1.3.4 Moral and ethical issues
  // =========================================================================
  {
    id: 'ict-1.3.4',
    code: '1.3.4',
    title: 'Moral and ethical issues',
    knowledgeCard: {
      summary:
        'Not everything technically legal is morally or ethically right. IT raises major debates over personal privacy vs security, tracking cookies, workplace and public monitoring (screen monitoring, facial recognition, geotagging, search tracking), and the human cost when personal data is mishandled.',
      keyTerms: [
        {
          term: 'Moral vs Ethical Issues',
          definition:
            'Moral issues concern personal individual principles of right and wrong (shaped by conscience, upbringing, culture). Ethical issues concern formal shared codes of conduct and professional standards expected within an organisation, industry, or society (e.g. BCS code of conduct, medical ethics).',
          },
        {
          term: 'Privacy vs Security Trade-off',
          definition:
            'Increasing surveillance or data collection (e.g. CCTV, facial recognition, encrypted-message scanning) may deter crime or protect national security, but erodes citizens’ personal privacy and freedom from constant monitoring.',
        },
        {
          term: 'Cookies (Essential vs Tracking/Third-Party)',
          definition:
            'Small text files stored by a browser on a user’s device. Essential cookies remember shopping baskets and logins; third-party tracking cookies profile browsing habits across sites to serve targeted ads—requiring transparent consent banners.',
        },
        {
          term: 'Monitoring Individuals',
          definition:
            'Employee screen/keystroke monitoring (boosts security/productivity vs destroys trust & causes stress); live Facial Recognition (identifies suspects vs false-positive bias & mass surveillance); Geotagging (location metadata on photos/phones aids navigation/safety vs reveals home/travel routines); Search Engine Tracking (personalises results vs filter bubbles & invasive profiling).',
        },
      ],
      examTips: [
        'Be ready to contrast MORAL (personal sense of right/wrong) vs ETHICAL (shared professional/societal code of conduct) vs LEGAL (enforceable Acts of Parliament with court penalties).',
        'For any monitoring question (facial recognition, employee screen tracking, cookies, geotagging), ALWAYS give a balanced two-sided view: one legitimate benefit AND one clear privacy/ethical concern.',
      ],
    },
    questions: [
      {
        id: 'ICT-1.3.4-Q01',
        type: 'mcq',
        difficulty: 'foundation',
        prompt:
          'How do MORAL issues differ from ETHICAL issues in ICT?',
        options: [
          'Moral issues reflect an individual’s personal beliefs about right and wrong, whereas ethical issues reflect shared professional or organisational codes of conduct',
          'Moral issues are enforced by prison sentences, whereas ethical issues only apply to hardware speeds',
          'Ethical issues only concern printers, while moral issues only concern smartphones',
          'There is zero distinction—both mean formal Acts of Parliament',
        ],
        correctIndex: 0,
        hint: 'Personal conscience = Moral; shared professional/societal standards = Ethical.',
        explanation:
          'Morals stem from personal conscience and values; ethics are shared codes of behaviour established by professions, workplaces, or society (distinct from statutory law).',
        marks: 1,
      },
      {
        id: 'ICT-1.3.4-Q02',
        type: 'matching',
        difficulty: 'core',
        scenario:
          'A privacy advocacy group publishes a report on everyday digital monitoring technologies.',
        prompt:
          'Match each monitoring/tracking technology to its primary privacy concern.',
        pairs: [
          {
            id: 'me1',
            left: 'Third-party tracking cookies',
            right:
              'Follows a user across dozens of independent websites to build detailed behavioural advertising profiles',
          },
          {
            id: 'me2',
            left: 'Geotagging metadata',
            right:
              'Embeds exact GPS latitude/longitude coordinates into uploaded smartphone photos, revealing a person’s home or school routine',
          },
          {
            id: 'me3',
            left: 'Live facial recognition',
            right:
              'Scans every passer-by in public spaces without consent and can misidentify minorities due to algorithmic bias',
          },
          {
            id: 'me4',
            left: 'Workplace screen monitoring',
            right:
              'Captures remote employees’ desktops and keystroke rates, raising workplace stress and distrust even if productivity metrics rise',
          },
        ],
        hint: 'Link GPS photo tags to geotagging, cross-site ad profiling to tracking cookies, and public biometric scanning to facial recognition.',
        explanation:
          'Each monitoring tool brings convenience or security alongside concrete privacy, autonomy, or fairness risks that organisations must weigh ethically.',
        marks: 4,
      },
      {
        id: 'ICT-1.3.4-Q03',
        type: 'categorise',
        difficulty: 'core',
        prompt:
          'Sort each example of browser cookie usage into Essential / Functional Cookies or Tracking / Marketing Cookies.',
        categories: [
          { id: 'ess', label: 'Essential / Functional', description: 'Needed for core site features' },
          { id: 'trk', label: 'Tracking / Marketing', description: 'Profiling & cross-site ads' },
        ],
        items: [
          { id: 'i1', text: 'Keeping items inside a supermarket online shopping basket between pages', categoryId: 'ess' },
          { id: 'i2', text: 'Remembering that a student is logged in and prefers Dark Mode', categoryId: 'ess' },
          { id: 'i3', text: 'Following a shopper from a holiday site to display flight ads on a news blog', categoryId: 'trk' },
          { id: 'i4', text: 'Selling aggregated browsing profiles to external ad-broker networks', categoryId: 'trk' },
        ],
        hint: 'Essential cookies keep carts, logins, and accessibility preferences working; tracking cookies follow users across sites for targeted ads.',
        explanation:
          'Cookies are not inherently harmful—essential cookies make modern websites work, while third-party tracking cookies raise ethical privacy concerns requiring informed consent.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.4-Q04',
        type: 'fill-blanks',
        difficulty: 'core',
        prompt:
          'Complete the discussion of search engine tracking and geotagging.',
        segments: [
          'Search engines record past queries and clicks to personalise future results, which improves relevance but can trap users inside a ',
          ' showing only viewpoints they already agree with. Meanwhile, disabling ',
          ' in a smartphone camera stops exact GPS coordinates from being embedded inside uploaded social-media photos.',
        ],
        answers: ['filter bubble', 'geotagging'],
        wordBank: [
          'filter bubble',
          'geotagging',
          'firewall',
          'blagging',
          'RLE',
        ],
        hint: 'Think of algorithmic echo chambers and GPS tags embedded in images.',
        explanation:
          'Search tracking trades privacy for convenience and can create filter bubbles, while disabling camera geotagging prevents strangers from pinpointing where photos were taken.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.4-Q05',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A software company realises it can legally buy users’ location history from a weather app and sell it to car insurers to raise premiums for people who drive late at night, without telling app users clearly.',
        prompt:
          'Why is this practice strongly criticised even if buried in small-print terms?',
        options: [
          'It violates ethical transparency and user privacy expectations by repurposing personal data in ways users never reasonably expected',
          'Weather apps cannot technically access GPS coordinates',
          'Car insurers are prohibited from using spreadsheets',
          'Selling data makes smartphones run out of RAM',
        ],
        correctIndex: 0,
        hint: 'Focus on fairness, informed consent, and unexpected secondary use of personal data.',
        explanation:
          'Even where terms appear in dense legal small print, covertly monetising sensitive location trails breaches ethical norms of transparency, fairness, and user autonomy.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.4-Q06',
        type: 'multi-select',
        difficulty: 'core',
        scenario:
          'A shopping centre trials automated facial recognition cameras at its main entrances to match visitors against a watchlist of known shoplifters.',
        prompt:
          'Select ALL THREE valid arguments (covering both sides of the ethical debate) raised by this trial.',
        options: [
          'Security benefit: May deter repeat shoplifters and alert guards rapidly to protect shop staff',
          'Privacy concern: Scans biometric face data of thousands of innocent shoppers without explicit consent',
          'Accuracy/fairness concern: False-positive matches can lead to innocent shoppers being wrongly detained or embarrassed',
          'Facial recognition cameras require every visitor to carry a wired Ethernet cable',
          'Facial recognition completely eliminates the need for shop tills',
        ],
        correctIndices: [0, 1, 2],
        hint: 'Pick one realistic security argument and two realistic privacy/bias concerns.',
        explanation:
          'Live facial recognition epitomises the privacy-versus-security trade-off: rapid crime deterrence weighed against mass biometric surveillance and false-positive errors.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.4-Q07',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A school installs monitoring software on classroom PCs that takes live thumbnail snapshots of students’ screens on the teacher’s dashboard and flags self-harm or cyberbullying keywords.',
        prompt:
          'What is the strongest ethical justification for this monitoring in a school setting?',
        options: [
          'Safeguarding students online, preventing cyberbullying, and keeping learners focused on lesson tasks during school time',
          'Selling students’ essays to third-party advertising agencies',
          'Replacing all classroom teachers with automated bots',
          'Deleting students’ personal home Wi-Fi passwords',
        ],
        correctIndex: 0,
        hint: 'Consider schools’ legal and moral safeguarding duty of care.',
        explanation:
          'In schools, transparent screen monitoring on school-owned devices is ethically justified by child safeguarding, e-safety, and maintaining an effective learning environment.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.4-Q08',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'An online charity database containing domestic-abuse refuge addresses is accidentally left publicly searchable due to careless IT testing.',
        prompt:
          'Beyond financial fines, what is the primary MORAL impact of this data exposure?',
        options: [
          'Putting vulnerable individuals at real physical danger and causing severe emotional distress after they trusted the charity to protect them',
          'Slightly slower loading times on the charity’s donation webpage',
          'Increased printer paper usage in the main office',
          'Higher electricity bills for the charity’s router',
        ],
        correctIndex: 0,
        hint: 'Focus on the human harm and broken moral duty of care toward vulnerable victims.',
        explanation:
          'Data breaches carry profound moral harm when vulnerable people suffer physical danger, anxiety, identity theft, or shattered trust.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.4-Q09',
        type: 'multi-select',
        difficulty: 'exam-challenge',
        scenario:
          'A bank allows remote call-centre employees to work from home using company laptops fitted with continuous webcam and mouse-jiggle tracking software.',
        prompt:
          'Select ALL TWO ethical drawbacks of intrusive employee home-monitoring software.',
        options: [
          'Invades employees’ private home environment and erodes mutual trust, increasing anxiety and staff turnover',
          'Measures raw mouse/screen activity rather than genuine work quality, unfairly penalising staff taking legitimate thinking or phone breaks',
          'Guarantees that customer broadband speeds increase by 300%',
          'Eliminates the need for encryption on the company VPN',
        ],
        correctIndices: [0, 1],
        hint: 'Focus on home privacy invasion, employee wellbeing/trust, and flawed productivity metrics.',
        explanation:
          'Over-intrusive home monitoring blurs domestic privacy boundaries, damages morale/mental health, and rewards "busy-work" clicks rather than actual outcomes.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.4-Q10',
        type: 'short-answer',
        difficulty: 'exam-challenge',
        scenario:
          'A city council plans to deploy live facial recognition vans at a busy summer music festival attended by 40,000 people to spot wanted criminals and missing vulnerable persons.',
        prompt:
          'Discuss BOTH sides of the privacy-versus-security debate for using live facial recognition at this festival, giving TWO arguments in favour and TWO ethical concerns against. (4 marks)',
        placeholder:
          'Give two benefits (security / safeguarding missing persons) and two ethical concerns (mass surveillance without consent / false positives or bias)...',
        modelAnswer:
          'Arguments in favour: (1) Public safety — officers can rapidly identify known violent offenders or terror suspects in a dense crowd of 40,000, preventing harm; (2) Safeguarding — it can quickly locate missing vulnerable people or lost children before they come to harm. Ethical concerns: (1) Erosion of privacy — thousands of law-abiding festivalgoers have their biometric facial features scanned and processed without explicit consent, creating a chilling mass-surveillance effect; (2) Risk of false positives and algorithmic bias — inaccurate matches could wrongly single out or detain innocent attendees, especially if training datasets under-represent certain demographic groups.',
        markScheme: [
          {
            id: 'ms1',
            point: 'Benefit 1: Enhanced public safety / rapid detection of wanted criminals or security threats in a large crowd',
            keywords: ['safety', 'criminal', 'suspect', 'crime', 'deter', 'threat', 'security'],
            marks: 1,
          },
          {
            id: 'ms2',
            point: 'Benefit 2: Helping locate missing vulnerable people / faster response than manual police spotting',
            keywords: ['missing', 'vulnerable', 'faster', 'crowd', '40,000', 'locate', 'find'],
            marks: 1,
          },
          {
            id: 'ms3',
            point: 'Ethical concern 1: Mass invasion of privacy / biometric scanning of innocent attendees without informed consent',
            keywords: ['privacy', 'consent', 'innocent', 'surveillance', 'biometric', 'tracked'],
            marks: 1,
          },
          {
            id: 'ms4',
            point: 'Ethical concern 2: False positives / algorithmic bias / wrongful accusation or misuse/retention of facial data',
            keywords: ['false positive', 'bias', 'mistake', 'wrongly', 'misidentif', 'error', 'stored', 'misuse'],
            marks: 1,
          },
        ],
        hint: 'Aim for strict balance: 2 security/safeguarding points FOR + 2 privacy/consent/bias points AGAINST.',
        explanation:
          'WJEC ethical "Discuss" questions reward balanced two-sided evaluation linking technology directly to the scenario.',
        marks: 4,
      },
    ],
  },
]
