import type { Topic } from '../../../types/quiz'

export const unit1_3_topicsB: Topic[] = [
  // =========================================================================
  // 1.3.5 Legal issues
  // =========================================================================
  {
    id: 'ict-1.3.5',
    code: '1.3.5',
    title: 'Legal issues',
    knowledgeCard: {
      summary:
        'UK IT use is governed by key legislation covering personal data protection (GDPR 2018 & Data Protection Act), cybercrime (Computer Misuse Act 1990), abusive electronic messages (Communications Act 2003), lawful state surveillance (Investigatory Powers Act / RIPA 2016), intellectual property (Copyright, Designs & Patents Act 1988), and workstation ergonomics (Health & Safety / DSE Regulations 1992).',
      keyTerms: [
        {
          term: 'GDPR 2018 (6 Core Principles)',
          definition:
            '(1) Lawfulness, fairness & transparency; (2) Purpose limitation (collected for specified purposes only); (3) Data minimisation (only collect what is strictly necessary); (4) Accuracy (kept accurate & up to date); (5) Storage limitation (deleted once no longer needed); (6) Integrity & confidentiality (protected against loss, theft, or unauthorised access). Replaces the earlier Data Protection Act 1998.',
        },
        {
          term: 'Computer Misuse Act 1990 (CMA)',
          definition:
            'Makes it a criminal offence to: (1) Gain unauthorised access to computer material (hacking/using someone else’s login); (2) Gain unauthorised access with intent to commit further offences (e.g. fraud); (3) Perform unauthorised acts to impair/modify computer operation (spreading malware, ransomware, DDoS, altering files).',
        },
        {
          term: 'Copyright, Designs & Patents Act 1988',
          definition:
            'Automatically protects original literary, artistic, musical, photographic, and software works from unauthorised copying, piracy, distribution, or commercial reuse without the creator’s licence/permission.',
        },
        {
          term: 'Communications Act 2003',
          definition:
            'Makes it illegal to send grossly offensive, indecent, obscene, menacing, or persistently annoying/false messages over a public electronic communications network (such as social media, texts, or email), or to dishonestly use telecoms without paying.',
        },
        {
          term: 'Regulation of Investigatory Powers Act / IPA 2016',
          definition:
            'Sets strict legal frameworks and warrants allowing police and intelligence agencies to intercept communications, access ISP browsing metadata, or demand decryption keys where necessary for national security or serious crime investigation.',
        },
        {
          term: 'Health & Safety (Display Screen Equipment) Regs 1992',
          definition:
            'Requires employers to assess workstations, provide adjustable ergonomic chairs/screens (preventing back/neck strain), anti-glare screens & funded eye tests/regular breaks (preventing eye strain), wrist rests/ergonomic keyboards (preventing RSI), and safe cable trunking (preventing trailing-wire trips/shocks).',
        },
      ],
      examTips: [
        'Always quote the FULL Act name AND year in WJEC exams: Computer Misuse Act 1990, Copyright, Designs & Patents Act 1988, Communications Act 2003, GDPR 2018, DSE Regulations 1992.',
        'For Health & Safety (DSE) questions, always pair the exact INJURY with its exact CAUSE and PREVENTION (e.g., RSI → repetitive typing without support → ergonomic keyboard, gel wrist rest, regular micro-breaks).',
        'Don’t confuse GDPR (how organisations legally handle personal data) with the Computer Misuse Act (criminal hacking, unauthorised login use, and malware).',
      ],
    },
    questions: [
      {
        id: 'ICT-1.3.5-Q01',
        type: 'matching',
        difficulty: 'foundation',
        prompt:
          'Match each UK IT Act to the exact offence or legal requirement it covers.',
        pairs: [
          {
            id: 'law1',
            left: 'Computer Misuse Act 1990',
            right:
              'Criminalises hacking into another person’s account, altering files without permission, or releasing malware/DDoS',
          },
          {
            id: 'law2',
            left: 'Copyright, Designs & Patents Act 1988',
            right:
              'Protects original software, photos, music, and text from unauthorised copying or piracy',
          },
          {
            id: 'law3',
            left: 'Communications Act 2003',
            right:
              'Makes it illegal to send menacing, grossly offensive, or malicious trolling messages via social media or text',
          },
          {
            id: 'law4',
            left: 'Investigatory Powers / RIPA 2016',
            right:
              'Governs lawful surveillance warrants enabling police and security services to intercept communications or request ISP metadata',
          },
        ],
        hint: 'CMA = hacking/malware; Copyright = creative IP/piracy; Communications Act = abusive messages; RIPA/IPA = lawful surveillance.',
        explanation:
          'Each UK Act targets a distinct legal domain: cybercrime (CMA 1990), intellectual property (CDPA 1988), abusive electronic messaging (CA 2003), and state investigatory powers (RIPA/IPA 2016).',
        marks: 4,
      },
      {
        id: 'ICT-1.3.5-Q02',
        type: 'matching',
        difficulty: 'core',
        scenario:
          'A supermarket loyalty scheme is audited by the Information Commissioner’s Office (ICO) against the six principles of GDPR 2018.',
        prompt:
          'Match each GDPR 2018 principle to the exact supermarket rule that enforces it.',
        pairs: [
          {
            id: 'gd1',
            left: 'Data minimisation',
            right:
              'Only asks shoppers for name and email—not irrelevant fields like marital status or passport number',
          },
          {
            id: 'gd2',
            left: 'Storage limitation',
            right:
              'Automatically deletes inactive loyalty accounts after 24 months rather than keeping old data forever',
          },
          {
            id: 'gd3',
            left: 'Purpose limitation',
            right:
              'Uses shoppers’ email addresses solely for loyalty points statements as promised, not secretly selling them to loan brokers',
          },
          {
            id: 'gd4',
            left: 'Integrity & confidentiality',
            right:
              'Encrypts the customer database and applies strict role-based access levels to prevent leaks',
          },
        ],
        hint: 'Minimisation = collect only what’s needed; Storage limitation = don’t keep forever; Purpose = use only for stated reason.',
        explanation:
          'The six GDPR principles—lawfulness/fairness/transparency, purpose limitation, data minimisation, accuracy, storage limitation, and integrity & confidentiality—govern every stage of personal data handling.',
        marks: 4,
      },
      {
        id: 'ICT-1.3.5-Q03',
        type: 'mcq',
        difficulty: 'foundation',
        scenario:
          'A small craft business copies high-resolution product photos directly off a rival studio’s website without asking permission and uses them in its own paid Instagram ads.',
        prompt: 'Which piece of UK legislation has the craft business breached?',
        options: [
          'Copyright, Designs & Patents Act 1988',
          'Health & Safety (Display Screen Equipment) Regulations 1992',
          'Computer Misuse Act 1990',
          'Communications Act 2003',
        ],
        correctIndex: 0,
        hint: 'Photographs on websites are automatically protected creative works even without a © symbol.',
        explanation:
          'Under the Copyright, Designs & Patents Act 1988, original photographs are protected automatically; reusing a competitor’s images commercially without a licence infringes copyright.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.5-Q04',
        type: 'categorise',
        difficulty: 'core',
        scenario:
          'An employer conducts a Health & Safety (Display Screen Equipment 1992) risk assessment across an open-plan call centre.',
        prompt:
          'Sort each workstation issue or prevention measure into Ergonomic / Muscular (Back, Neck, RSI) or Eye Strain & Electrical/Trip Safety.',
        categories: [
          {
            id: 'ergo',
            label: 'Posture, Neck & RSI',
            description: 'Backache, neck ache & repetitive strain',
          },
          {
            id: 'eye',
            label: 'Eye Strain & Physical Hazards',
            description: 'Vision fatigue & trailing wires',
          },
        ],
        items: [
          { id: 'i1', text: 'Adjustable lumbar chair with feet flat on footrest to prevent backache', categoryId: 'ergo' },
          { id: 'i2', text: 'Gel wrist rest and ergonomic split keyboard to reduce RSI', categoryId: 'ergo' },
          { id: 'i3', text: 'Positioning top of monitor at eye level to stop neck strain', categoryId: 'ergo' },
          { id: 'i4', text: 'Anti-glare screen filters, blinds, and employer-funded eye tests', categoryId: 'eye' },
          { id: 'i5', text: 'Taking regular screen breaks (e.g., 20-20-20 visual rule)', categoryId: 'eye' },
          { id: 'i6', text: 'Securing trailing power leads inside floor cable trunking to prevent trips', categoryId: 'eye' },
        ],
        hint: 'Posture/chair/wrist/monitor height tackle back, neck & RSI; glare/eye tests/breaks & cable covers tackle eyes & trip hazards.',
        explanation:
          'The DSE Regulations 1992 protect habitual screen workers against musculoskeletal pain (back, neck, RSI), visual fatigue (eye strain), and physical electrical/trip hazards.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.5-Q05',
        type: 'fill-blanks',
        difficulty: 'core',
        scenario:
          'A disgruntled former restaurant manager uses a colleague’s guessed password to log into the booking system from home and deletes every Saturday reservation.',
        prompt:
          'Complete the legal analysis of this incident.',
        segments: [
          'Logging into the booking portal without permission breaks the ',
          ' (1990) under the offence of unauthorised access. Because the ex-manager also intentionally wiped bookings to disrupt the business, they committed the more serious offence of unauthorised ',
          ' of computer material. Meanwhile, the earlier ',
          ' 1998 was superseded in 2018 by UK GDPR and the Data Protection Act 2018.',
        ],
        answers: ['Computer Misuse Act', 'modification', 'Data Protection Act'],
        wordBank: [
          'Computer Misuse Act',
          'modification',
          'Data Protection Act',
          'Communications Act',
          'encryption',
          'compression',
        ],
        hint: 'Recall the 1990 cybercrime law, the act of altering/deleting data, and the 1998 predecessor to GDPR.',
        explanation:
          'Both unauthorised login and intentional deletion/impairment violate the Computer Misuse Act 1990; UK data protection evolved from the Data Protection Act 1998 to GDPR / DPA 2018.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.5-Q06',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'An online troll sends repeated threatening and grossly offensive direct messages to a local athlete over a public social media platform.',
        prompt: 'Which UK Act specifically prosecutes sending menacing or grossly offensive messages over a public electronic communications network?',
        options: [
          'Communications Act 2003',
          'Copyright, Designs & Patents Act 1988',
          'Display Screen Equipment Regulations 1992',
          'Data Protection Act 1998',
        ],
        correctIndex: 0,
        hint: 'Section 127 of this 2003 Act specifically targets improper use of public electronic networks.',
        explanation:
          'Section 127 of the Communications Act 2003 makes sending grossly offensive, indecent, obscene, or menacing messages across public electronic networks a criminal offence.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.5-Q07',
        type: 'multi-select',
        difficulty: 'core',
        prompt:
          'Select ALL THREE actions that are illegal offences under the Computer Misuse Act 1990.',
        options: [
          'Guessing a classmate’s password to read their private school drive without permission',
          'Writing and releasing a ransomware worm that encrypts a hospital’s files',
          'Hiring a DDoS botnet to knock a rival gaming server offline',
          'Running an authorised White-Hat penetration test with a signed written contract',
          'Installing free open-source LibreOffice on your own home laptop',
        ],
        correctIndices: [0, 1, 2],
        hint: 'Any UNAUTHORISED access, modification, or impairment of computer systems breaks the 1990 Act.',
        explanation:
          'Unauthorised access, malware distribution, and DDoS impairment are criminal offences under the CMA 1990, whereas contracted White-Hat testing and lawful open-source installs are completely legal.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.5-Q08',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A customer moves house and informs their broadband provider twice, yet the provider keeps sending sensitive account letters to the old address because it failed to update its customer database.',
        prompt: 'Which of the six GDPR 2018 principles has the broadband provider most clearly violated?',
        options: [
          'Accuracy (personal data must be accurate and, where necessary, kept up to date)',
          'Storage limitation',
          'Data minimisation',
          'Purpose limitation',
        ],
        correctIndex: 0,
        hint: 'The customer explicitly gave updated contact details, yet the stored record remained outdated/wrong.',
        explanation:
          'GDPR’s Accuracy principle obliges organisations to take every reasonable step to rectify inaccurate or outdated personal records without delay.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.5-Q09',
        type: 'mcq',
        difficulty: 'exam-challenge',
        scenario:
          'Counter-terrorism investigators obtain a judicially approved warrant requiring an Internet Service Provider to supply recent connection logs for a suspect involved in an organised cyber-extortion ring.',
        prompt: 'Which UK legislation provides the legal framework and judicial oversight for this investigatory access?',
        options: [
          'Regulation of Investigatory Powers Act / Investigatory Powers Act 2016',
          'Copyright, Designs & Patents Act 1988',
          'Health & Safety (Display Screen Equipment) Regulations 1992',
          'Communications Act 2003',
        ],
        correctIndex: 0,
        hint: 'Its title directly references "Investigatory Powers" for public authorities and law enforcement.',
        explanation:
          'The Regulation of Investigatory Powers / Investigatory Powers Act 2016 regulates lawful interception, communications data retention, and warranted surveillance with judicial safeguards.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.5-Q10',
        type: 'mcq',
        difficulty: 'foundation',
        scenario:
          'An office administrator who types customer orders for 7 hours a day develops persistent tingling, numbness, and pain in their wrists and fingers.',
        prompt:
          'Which DSE health condition is the administrator experiencing, and what is an effective workplace prevention?',
        options: [
          'Repetitive Strain Injury (RSI) — prevented using an ergonomic keyboard, padded wrist rest, correct desk height, and regular short breaks',
          'Eye strain — prevented using trailing extension cables',
          'Packet sniffing — prevented using a firewall',
          'Backache — prevented using anti-glare monitor coating alone',
        ],
        correctIndex: 0,
        hint: 'Repetitive fine hand/wrist movements at poorly positioned keyboards cause this condition.',
        explanation:
          'RSI results from prolonged repetitive typing/mousing in awkward wrist positions; ergonomic keyboards/mice, wrist rests, correct arm posture, and regular breaks prevent it.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.5-Q11',
        type: 'short-answer',
        difficulty: 'exam-challenge',
        scenario:
          'A newly opened dental clinic collects patient medical questionnaires online. Currently, the clinic asks for patients’ annual salary (unneeded for dental care), keeps ex-patients’ files indefinitely with no deletion policy, and leaves printed forms near an unguarded desk.',
        prompt:
          'Identify TWO GDPR 2018 principles the dental clinic is breaching in this scenario and explain the exact corrective action the clinic must take for each. (4 marks)',
        placeholder:
          'Name two GDPR principles breached (Data Minimisation, Storage Limitation, or Integrity & Confidentiality) and state the specific fix for each...',
        modelAnswer:
          '1. Data Minimisation: Collecting patients’ annual salary is irrelevant and excessive for dental treatment; the clinic must remove the salary field so it collects only data strictly necessary for care and billing. 2. Storage Limitation: Keeping ex-patients’ records indefinitely breaches GDPR; the clinic must set a formal retention schedule and securely delete/shred records once the statutory retention period ends. (Integrity & Confidentiality is equally valid: leaving forms unattended risks unauthorised disclosure and must be fixed by locked storage, encryption, and restricted access levels.)',
        markScheme: [
          {
            id: 'ms1',
            point:
              'Correctly names GDPR Principle 1 breached in the scenario (Data Minimisation, Storage Limitation, or Integrity & Confidentiality)',
            keywords: ['minimisation', 'minimization', 'storage limitation', 'integrity', 'confidentiality'],
            marks: 1,
          },
          {
            id: 'ms2',
            point:
              'Links Principle 1 to the clinic scenario AND specifies the corrective action (e.g., remove salary box / set deletion schedule / lock away or encrypt forms)',
            keywords: ['salary', 'remove', 'delete', 'shred', 'retention', 'lock', 'encrypt', 'access'],
            marks: 1,
          },
          {
            id: 'ms3',
            point:
              'Correctly names a SECOND distinct GDPR Principle breached (from Data Minimisation, Storage Limitation, Integrity & Confidentiality, or Purpose Limitation)',
            keywords: ['storage', 'minimis', 'integrity', 'confidential', 'purpose', 'fairness', 'transparen'],
            marks: 1,
          },
          {
            id: 'ms4',
            point:
              'Links Principle 2 to a different clinic flaw AND gives a concrete corrective fix',
            keywords: ['indefinitely', 'policy', 'secure', 'unguarded', 'desk', 'necessary', 'destroy', 'schedule'],
            marks: 1,
          },
        ],
        hint: 'Match the three clinic flaws directly to GDPR principles: asking salary → Data Minimisation; keeping forever → Storage Limitation; unguarded desk → Integrity & Confidentiality.',
        explanation:
          'Applying specific GDPR 2018 principles directly to scenario evidence and stating concrete fixes earns full marks every time.',
        marks: 4,
      },
    ],
  },

  // =========================================================================
  // 1.3.6 Cultural, personal and environmental impact of ICT
  // =========================================================================
  {
    id: 'ict-1.3.6',
    code: '1.3.6',
    title: 'Cultural, personal and environmental impact of ICT',
    knowledgeCard: {
      summary:
        'ICT reshapes employment (automation, retraining, hot-desking, homeworking/teleworking, videoconferencing), media & culture (streaming, VoD, DAB, e-books, drones, social media, net neutrality, self-driving cars), personal wellbeing (addiction, mental health, digital divide), and the planet (Green IT, e-waste, global supply chains, and rare-earth / lithium-ion battery mining).',
      keyTerms: [
        {
          term: 'Homeworking vs Teleworking & Hot-Desking',
          definition:
            'Homeworking = working from a fixed home office via broadband; Teleworking = working remotely from any location (trains, client sites, cafés, home) using mobile tech. Hot-desking = shared non-assigned office desks cutting office rent. Pros: no commute, lower office overheads, wider talent pool; Cons: social isolation, blurred work-life boundaries, home security/distraction risks.',
        },
        {
          term: 'Traditional vs New Media',
          definition:
            'Traditional media (print newspapers, scheduled broadcast TV/FM radio, paper books) vs New digital media (Video-on-Demand [VoD], music/film streaming, DAB digital radio, e-books)—offering instant global access and interactivity, while disrupting high-street bookstores and local print press.',
        },
        {
          term: 'Green IT, E-Waste & Rare Earth / Lithium-Ion Mining',
          definition:
            'Green IT cuts energy & waste (sleep modes, virtualised servers, refurbished hardware, WEEE recycling). E-waste leaks toxic lead/mercury/cadmium when dumped illegally abroad. Mining lithium and rare-earth elements consumes huge water supplies in arid regions, leaches toxic chemicals, sparks local land conflicts, relies on finite reserves, poses battery fire/explosion risks, and is complex/costly to recycle.',
        },
        {
          term: 'Digital Divide',
          definition:
            'The gap between people who have reliable, affordable high-speed ICT access and digital skills versus those excluded by low income, rural broadband blackspots, age, disability, or lack of education.',
        },
        {
          term: 'Net Neutrality & Social Media Wellbeing',
          definition:
            'Net neutrality is the principle that ISPs must treat all lawful internet traffic equally without throttling or charging extra to favour specific apps/sites. Social media helps small firms promote globally, yet fuels cyberbullying, fake news/misinformation, comparison anxiety, sleep loss, and screen addiction.',
        },
      ],
      examTips: [
        'For Lithium-Ion / Rare Earth mining questions, pack in specific environmental & human points: massive water depletion in dry regions, toxic chemical leaching into soil/rivers, local community conflict, finite non-renewable supply, battery explosion/fire hazards, and difficult recycling.',
        'Clearly distinguish Homeworking (fixed home base) from Teleworking (working anywhere on the move), and evaluate impacts for BOTH employee and employer.',
        'Digital Divide is NOT just about money—remember age, rural geography (slow broadband), education/digital literacy, and accessibility.',
      ],
    },
    questions: [
      {
        id: 'ICT-1.3.6-Q01',
        type: 'categorise',
        difficulty: 'foundation',
        prompt:
          'Sort each IT practice into Green IT (environmentally responsible) or Non-Green IT (high environmental harm).',
        categories: [
          { id: 'green', label: 'Green IT', description: 'Reduces carbon footprint & waste' },
          { id: 'non', label: 'Non-Green IT', description: 'Wastes energy & accelerates e-waste' },
        ],
        items: [
          { id: 'i1', text: 'Consolidating 12 under-used physical servers into virtual servers on 2 energy-efficient hosts', categoryId: 'green' },
          { id: 'i2', text: 'Enabling automatic sleep timers, double-sided printing, and certified WEEE refurbishment', categoryId: 'green' },
          { id: 'i3', text: 'Leaving 300 office PCs and monitors powered on at full brightness all weekend', categoryId: 'non' },
          { id: 'i4', text: 'Replacing working smartphones every 12 months and dumping old handsets in landfill', categoryId: 'non' },
        ],
        hint: 'Green IT extends hardware life, reduces power draw, and recycles responsibly.',
        explanation:
          'Green IT lowers both energy emissions and toxic e-waste through virtualisation, power management, longer upgrade cycles, and regulated recycling.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.6-Q02',
        type: 'multi-select',
        difficulty: 'core',
        scenario:
          'An electric-vehicle and smartphone battery manufacturer publishes an environmental risk review of lithium-ion and rare-earth element extraction.',
        prompt:
          'Select ALL FOUR genuine environmental, safety, or social risks associated with mining rare-earth elements and manufacturing lithium-ion batteries.',
        options: [
          'Enormous water consumption in arid desert regions, depleting local farming and drinking supplies',
          'Toxic chemical leaching contaminating surrounding soil, rivers, and ecosystems',
          'Finite non-renewable resources paired with local land/community conflicts and complex recycling',
          'Thermal runaway fire and explosion hazards if batteries are punctured or improperly disposed of',
          'Mining lithium increases local rainfall and permanently cleans polluted rivers',
        ],
        correctIndices: [0, 1, 2, 3],
        hint: 'Remember the WJEC lithium/rare-earth checklist: water in arid zones, toxic leaching, local conflict, finite resource, fire/explosive risk, recycling.',
        explanation:
          'Extracting lithium and rare-earth metals strains arid water tables, risks toxic runoff and local conflict, depletes finite reserves, and introduces battery fire/recycling challenges.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.6-Q03',
        type: 'matching',
        difficulty: 'core',
        prompt:
          'Match each modern workplace or cultural ICT concept to its accurate definition.',
        pairs: [
          {
            id: 'cu1',
            left: 'Hot-desking',
            right:
              'Shared office workstations booked on demand by hybrid staff rather than assigning one permanent desk per employee',
          },
          {
            id: 'cu2',
            left: 'Net neutrality',
            right:
              'The principle that ISPs treat all lawful internet traffic equally without throttling or charging sites for fast lanes',
          },
          {
            id: 'cu3',
            left: 'Digital divide',
            right:
              'Social and economic inequality between those with affordable high-speed ICT access/skills and those without',
          },
          {
            id: 'cu4',
            left: 'Teleworking',
            right:
              'Performing job duties remotely from any location—such as trains, cafés, client sites, or home—using mobile ICT',
          },
        ],
        hint: 'Hot-desking shares office desks; Net neutrality forbids ISP traffic bias; Teleworking works from any remote location.',
        explanation:
          'Knowing precise definitions of hot-desking, teleworking, net neutrality, and the digital divide unlocks high-mark WJEC evaluation answers.',
        marks: 4,
      },
      {
        id: 'ICT-1.3.6-Q04',
        type: 'categorise',
        difficulty: 'foundation',
        prompt:
          'Sort each media service into Traditional Media or New Digital Media.',
        categories: [
          { id: 'trad', label: 'Traditional Media', description: 'Physical print & scheduled analogue broadcast' },
          { id: 'new', label: 'New Digital Media', description: 'On-demand, streamed & interactive digital' },
        ],
        items: [
          { id: 'i1', text: 'Printed daily broadsheet newspapers and paperback books', categoryId: 'trad' },
          { id: 'i2', text: 'Scheduled terrestrial TV broadcasts and analogue FM radio', categoryId: 'trad' },
          { id: 'i3', text: 'Video-on-Demand (VoD) platforms and music streaming apps', categoryId: 'new' },
          { id: 'i4', text: 'DAB digital radio stations and downloadable e-books', categoryId: 'new' },
        ],
        hint: 'VoD, streaming, DAB, and e-books are digital "new media" formats.',
        explanation:
          'New digital media (VoD, streaming, DAB, e-books) offers instant convenience, searchability, and portability, while challenging traditional print publishers and scheduled TV channels.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.6-Q05',
        type: 'fill-blanks',
        difficulty: 'core',
        scenario:
          'A multinational consultancy shifts 60% of its client meetings from domestic flights to cloud videoconferencing.',
        prompt:
          'Complete the evaluation of videoconferencing and global ICT manufacturing.',
        segments: [
          'Videoconferencing reduces business travel costs, saves commuting time, and lowers corporate ',
          ' emissions, though poor broadband or time-zone differences can hinder rapport. Meanwhile, ',
          ' supply chains ship minerals, microchips, and finished phones across continents, creating high transport emissions and huge volumes of toxic ',
          ' when short-lived devices are discarded.',
        ],
        answers: ['carbon', 'global production', 'e-waste'],
        wordBank: [
          'carbon',
          'global production',
          'e-waste',
          'net neutrality',
          'DAB',
          'hot-desking',
        ],
        hint: 'Cutting flights lowers CO2/carbon; electronics cross continents in global production lines and end up as electronic waste.',
        explanation:
          'Videoconferencing curbs travel carbon emissions, whereas globalised electronics production lines and rapid upgrade cycles fuel transport pollution and hazardous e-waste.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.6-Q06',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'An elderly resident living in a remote Welsh village has no home broadband and struggles when the local council moves bus-pass renewals and GP bookings exclusively online.',
        prompt: 'Which societal issue is clearly illustrated by this resident’s experience?',
        options: [
          'The digital divide (exclusion driven by rural connectivity, age, and digital literacy barriers)',
          'Net neutrality violation',
          'Cyber-physical attack',
          'Hot-desking inefficiency',
        ],
        correctIndex: 0,
        hint: 'When essential public services go online-only, digitally excluded residents get left behind.',
        explanation:
          'The digital divide disproportionately affects low-income households, rural areas with poor broadband, and older/less digitally confident citizens when offline services close.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.6-Q07',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'An ISP signs a deal with a major video streaming giant to deliver its films at full speed while deliberately slowing down a smaller competing indie-film streaming service unless the indie firm pays an extra fee.',
        prompt: 'Which key internet principle is the ISP violating?',
        options: [
          'Net neutrality',
          'Green IT',
          'Digital footprint minimisation',
          'GDPR accuracy',
        ],
        correctIndex: 0,
        hint: 'All lawful internet packets should be treated equally without paid "fast lanes".',
        explanation:
          'Breaking net neutrality lets wealthy platforms buy priority fast lanes while throttling smaller innovators, harming fair competition and open access to information.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.6-Q08',
        type: 'multi-select',
        difficulty: 'core',
        scenario:
          'A supermarket introduces self-checkout kiosks and automated warehouse picking robots, reducing routine cashier hours while creating new IT maintenance roles.',
        prompt:
          'Select ALL THREE realistic employment impacts of workplace ICT automation.',
        options: [
          'Reduction in routine manual/clerical jobs such as checkout operators and warehouse pickers',
          'Creation of higher-skilled roles in robotics maintenance, data analysis, and software support',
          'Increased demand for employer-funded retraining and lifelong upskilling of displaced staff',
          'Complete elimination of every human manager and technician overnight',
          'Permanent ban on collaborative cloud software in supermarkets',
        ],
        correctIndices: [0, 1, 2],
        hint: 'Automation shifts employment patterns—eliminating repetitive roles while creating technical jobs requiring retraining.',
        explanation:
          'ICT automation reshapes employment rather than destroying all work: routine jobs decline while technical roles grow, making workforce retraining essential.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.6-Q09',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A teenage student spends six hours every night scrolling algorithmic short-video feeds on social media, checking notifications compulsively and comparing their appearance to heavily filtered influencer photos.',
        prompt:
          'Which personal wellbeing impact of ICT is highlighted in this scenario?',
        options: [
          'Screen addiction, sleep deprivation, and negative mental-health impacts such as anxiety and low self-esteem',
          'Improved ergonomic posture under DSE regulations',
          'Higher workplace retraining costs',
          'Reduced household Wi-Fi electricity usage',
        ],
        correctIndex: 0,
        hint: 'Algorithmic feeds and filtered comparisons directly affect sleep, focus, and mental wellbeing.',
        explanation:
          'Excessive social-media engagement can drive compulsive addiction, disrupted sleep, cyberbullying exposure, fake-news stress, and comparison-driven anxiety.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.6-Q10',
        type: 'multi-select',
        difficulty: 'exam-challenge',
        scenario:
          'A logistics company pilots autonomous self-driving delivery vans and aerial camera drones to speed up parcel drop-offs across suburban neighbourhoods.',
        prompt:
          'Select ALL THREE genuine cultural, safety, or ethical concerns surrounding self-driving vehicles and commercial drones.',
        options: [
          'Legal liability uncertainty if a self-driving car’s AI makes a fatal split-second crash decision',
          'Privacy intrusion and noise nuisance from camera drones flying over residential gardens',
          'Large-scale job displacement for human delivery drivers and courier staff',
          'Self-driving vehicles cannot use GPS or sensors of any kind',
          'Drones require a physical Ethernet cable plugged into every house',
        ],
        correctIndices: [0, 1, 2],
        hint: 'Focus on crash liability/ethics, aerial privacy/safety, and driver employment.',
        explanation:
          'Autonomous vehicles and drones promise faster logistics and fewer human-error crashes, yet raise major ethical liability, aerial privacy, airspace safety, and driver job-loss debates.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.6-Q11',
        type: 'short-answer',
        difficulty: 'exam-challenge',
        scenario:
          'A Welsh software consultancy moves from a city-centre office to permanent homeworking for its 45 staff, keeping only a small hub of 10 hot-desks for occasional team days.',
        prompt:
          'Evaluate homeworking by giving ONE advantage and ONE disadvantage for the EMPLOYEES, and ONE advantage and ONE disadvantage for the EMPLOYER. (4 marks)',
        placeholder:
          'Cover all four quadrants clearly: Employee Pro, Employee Con, Employer Pro, Employer Con...',
        modelAnswer:
          'Employee advantage: Saves daily commuting time and fuel/train costs while offering a better work-life balance and flexibility around family commitments. Employee disadvantage: Risk of social isolation from colleagues, blurred boundaries between work and personal life (working unpaid overtime), and higher home heating/electricity bills. Employer advantage: Major savings on office rent, utilities, and desk space (using 10 hot-desks instead of 45) plus access to a wider national talent pool. Employer disadvantage: Harder to monitor staff wellbeing/productivity, reduced spontaneous team collaboration, and increased cybersecurity risks on home Wi-Fi networks.',
        markScheme: [
          {
            id: 'ms1',
            point: 'Employee advantage: Saves commute time/money, improved flexibility/work-life balance, or quieter tailored workspace',
            keywords: ['commute', 'travel', 'time', 'money', 'flexib', 'balance', 'family'],
            marks: 1,
          },
          {
            id: 'ms2',
            point: 'Employee disadvantage: Social isolation/loneliness, blurred work-life boundaries/distractions, or higher home energy bills',
            keywords: ['isolat', 'lonely', 'distract', 'boundar', 'bill', 'heating', 'electric', 'switch off'],
            marks: 1,
          },
          {
            id: 'ms3',
            point: 'Employer advantage: Lower office rent/utility overheads (via hot-desking), wider talent recruitment pool, or reduced absenteeism',
            keywords: ['rent', 'overhead', 'office', 'save', 'cost', 'talent', 'recruit', 'hot-desk'],
            marks: 1,
          },
          {
            id: 'ms4',
            point: 'Employer disadvantage: Harder supervision/team cohesion, home cybersecurity/GDPR risks, or cost of supplying home IT/DSE equipment',
            keywords: ['supervis', 'monitor', 'collaborat', 'security', 'wi-fi', 'cyber', 'team', 'equipment'],
            marks: 1,
          },
        ],
        hint: 'Make sure you explicitly answer all FOUR perspectives: Employee Pro + Con, Employer Pro + Con.',
        explanation:
          'Structured 4-part evaluation (Employee +/- and Employer +/-) directly matches WJEC mark schemes for homeworking and teleworking questions.',
        marks: 4,
      },
    ],
  },

  // =========================================================================
  // 1.3.7 Digital footprint
  // =========================================================================
  {
    id: 'ict-1.3.7',
    code: '1.3.7',
    title: 'Digital footprint',
    knowledgeCard: {
      summary:
        'A digital footprint is the permanent trail of data left behind whenever a person or business uses the internet—divided into Active (deliberately shared) and Passive (collected automatically behind the scenes). Managing online identity protects future job prospects, separates personal life from business branding, and guards against identity theft.',
      keyTerms: [
        {
          term: 'Active Digital Footprint',
          definition:
            'Data a user deliberately posts or submits online: social media posts, photos, comments, online reviews, forum replies, sent emails, and filled web forms.',
        },
        {
          term: 'Passive Digital Footprint',
          definition:
            'Data gathered automatically without deliberate sharing: IP addresses, browser tracking cookies, search history, app location/GPS logs, page dwell time, and purchase analytics.',
        },
        {
          term: 'Online Identity & Job Applications',
          definition:
            'Employers and universities routinely search candidates online. Offensive posts, inappropriate photos, or complaining about past bosses can cost a job offer, whereas a positive footprint (LinkedIn, coding/craft portfolio, volunteering) strengthens applications.',
        },
        {
          term: 'Risks of Using a Personal Profile for Business',
          definition:
            'Loss of personal/family privacy, lack of professionalism, conflicting personal/political opinions alienating customers, limited business reach & missing analytics/ad tools, brand inconsistency, and heightened legal/account-security risks (if personal account is hacked or violates platform business terms).',
        },
        {
          term: 'Identity Theft Methods',
          definition:
            'Criminals steal personal details to impersonate victims financially via: Phishing (fake emails/sites), Blagging (tricking victims via invented pretext), Malware/Keyloggers (stealing logins silently), Dumpster diving (rummaging through unshredded bins for bank statements/bills), and Shouldering (watching PINs/passwords over someone’s shoulder).',
        },
      ],
      examTips: [
        'Active vs Passive quick test: Did the user click "Post / Send / Submit"? → Active. Was it logged silently in the background (IP, cookies, search history, GPS)? → Passive.',
        'For "personal social media account used for a small business" scenarios (a very popular WJEC craft/restaurant business topic!), remember the 6 textbook risks: loss of privacy, lack of professionalism, conflicting interests, limited reach/analytics, inconsistency, and legal/security risks.',
        'Don’t forget OFFLINE identity-theft methods like Dumpster Diving (unshredded utility bills/statements) and Shouldering alongside online Phishing, Blagging, and Malware.',
      ],
    },
    questions: [
      {
        id: 'ICT-1.3.7-Q01',
        type: 'categorise',
        difficulty: 'foundation',
        prompt:
          'Sort each online trace into Active Digital Footprint or Passive Digital Footprint.',
        categories: [
          {
            id: 'active',
            label: 'Active Digital Footprint',
            description: 'Deliberately posted or submitted by user',
          },
          {
            id: 'passive',
            label: 'Passive Digital Footprint',
            description: 'Logged automatically behind the scenes',
          },
        ],
        items: [
          { id: 'i1', text: 'Posting a holiday video and caption on TikTok or Instagram', categoryId: 'active' },
          { id: 'i2', text: 'Leaving a 5-star public review for a local café', categoryId: 'active' },
          { id: 'i3', text: 'Submitting an online competition entry form with your email', categoryId: 'active' },
          { id: 'i4', text: 'A website silently logging your IP address and device browser type', categoryId: 'passive' },
          { id: 'i5', text: 'Third-party cookies recording which shoe pages you viewed', categoryId: 'passive' },
          { id: 'i6', text: 'Background smartphone GPS history tracking places you visited', categoryId: 'passive' },
        ],
        hint: 'Active = conscious posting/submitting; Passive = silent background tracking (IP, cookies, GPS logs).',
        explanation:
          'Users control their active footprint directly through posts and reviews, whereas passive footprints accumulate invisibly via IP logs, cookies, and location tracking.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.7-Q02',
        type: 'matching',
        difficulty: 'core',
        scenario:
          'A consumer advice agency publishes a leaflet warning families how criminals steal identities to open fraudulent credit cards.',
        prompt:
          'Match each identity theft method to how the criminal captures the victim’s personal details.',
        pairs: [
          {
            id: 'id1',
            left: 'Dumpster diving',
            right:
              'Searching through household or office rubbish bins for unshredded bank statements, payslips, and utility bills',
          },
          {
            id: 'id2',
            left: 'Phishing',
            right:
              'Sending a convincing fake delivery-fee text linking to a clone webpage that harvests card numbers and date of birth',
          },
          {
            id: 'id3',
            left: 'Malware (Spyware / Keylogger)',
            right:
              'Secretly infecting a laptop to record typed online-banking logins and saved browser autofill profiles',
          },
          {
            id: 'id4',
            left: 'Shouldering',
            right:
              'Peering over a commuter’s shoulder on a bus to read their mobile banking PIN and passcode',
          },
        ],
        hint: 'Dumpster diving happens physically in bins; shouldering is watching over a shoulder; phishing uses fake links.',
        explanation:
          'Identity thieves combine physical methods (dumpster diving, shouldering) with digital methods (phishing, blagging, malware) to assemble enough data to impersonate victims.',
        marks: 4,
      },
      {
        id: 'ICT-1.3.7-Q03',
        type: 'multi-select',
        difficulty: 'core',
        scenario:
          'A newly launched handmade-candle craft business promotes its products solely through the owner’s personal Facebook profile instead of setting up a dedicated Business Page.',
        prompt:
          'Select ALL FOUR genuine risks of using a personal social media profile to run a business.',
        options: [
          'Loss of personal privacy—customers and strangers can see family photos, home town, and personal friends',
          'Lack of professionalism and brand inconsistency when casual weekend posts sit beside product listings',
          'Conflicting interests—personal political or heated opinions can alienate paying customers',
          'Limited reach and missing business analytics, scheduling, and paid advertising tools (plus potential breach of platform terms)',
          'Personal social media accounts automatically encrypt every customer invoice with quantum cryptography',
        ],
        correctIndices: [0, 1, 2, 3],
        hint: 'Remember the WJEC business-vs-personal profile risks: privacy, professionalism, conflicting views, reach/analytics, consistency, and legal/security.',
        explanation:
          'Dedicated business accounts protect personal privacy, keep branding consistent and professional, avoid personal opinion conflicts, unlock analytics/ads, and comply with platform terms.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.7-Q04',
        type: 'mcq',
        difficulty: 'foundation',
        scenario:
          'An apprentice applies for a junior IT support role at a bank. Before interviews, the HR manager searches the applicant’s name online and discovers public posts from two years ago mocking a previous manager and sharing offensive memes.',
        prompt:
          'How is this applicant’s digital footprint most likely to affect their job application?',
        options: [
          'The bank may reject the application because public posts remain archived/searchable and signal poor judgement and reputational risk to an employer',
          'Posts older than 30 days are automatically erased from the entire internet',
          'Employers are never allowed to view public social media profiles',
          'The posts only affect the applicant’s passive footprint, not their active footprint',
        ],
        correctIndex: 0,
        hint: 'Public online posts are persistent and routinely checked by recruiters.',
        explanation:
          'Digital footprints are hard to erase completely; screenshots, caches, and old public posts can directly cost candidates job or university offers.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.7-Q05',
        type: 'fill-blanks',
        difficulty: 'core',
        prompt:
          'Complete the guidance on building a positive online identity and reducing passive tracking.',
        segments: [
          'A student can cultivate a positive ',
          ' digital footprint by publishing a clean portfolio of coding or design projects and volunteering achievements. To limit their ',
          ' footprint, they can clear tracking ',
          ', disable app location tracking, and use privacy-focused browser settings.',
        ],
        answers: ['active', 'passive', 'cookies'],
        wordBank: [
          'active',
          'passive',
          'cookies',
          'dumpster diving',
          'routers',
          'plotters',
        ],
        hint: 'Portfolio posts are intentionally shared (active); hidden tracking files stored by browsers are cookies (passive).',
        explanation:
          'Managing both sides of a digital footprint means curating a constructive active online presence while tightening browser/app settings to curb passive tracking.',
        marks: 3,
      },
      {
        id: 'ICT-1.3.7-Q06',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A small bakery owner frequently posts birthday photos showing her children’s school uniform badges, her pet’s name, and her mother’s maiden name on a public social media profile.',
        prompt:
          'Why does oversharing these personal details create a direct cybersecurity and identity-theft risk?',
        options: [
          'Attackers use publicly posted personal facts to guess password security questions, craft convincing blagging/phishing lures, or impersonate the victim',
          'Uploading photos slows down the bakery’s wired Ethernet switch permanently',
          'It breaks the Health & Safety (Display Screen Equipment) Regulations 1992',
          'It converts lossless PNG photos into magnetic tape backups',
        ],
        correctIndex: 0,
        hint: 'Think of standard bank security questions ("Mother’s maiden name?", "First pet’s name?") and targeted social engineering.',
        explanation:
          'Overshared active footprint details give identity thieves exact answers to security recovery questions and realistic personal hooks for blagging and spear-phishing.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.7-Q07',
        type: 'mcq',
        difficulty: 'core',
        scenario:
          'A homeowner throws unopened pre-approved credit-card offers, mobile phone bills, and old bank statements straight into their kerbside recycling bin without destroying them.',
        prompt: 'Which identity theft method are they leaving themselves vulnerable to, and what is the simplest prevention?',
        options: [
          'Dumpster diving — prevented by cross-cut shredding sensitive paper documents and switching to paperless e-statements',
          'SQL injection — prevented by turning off Wi-Fi',
          'DDoS attack — prevented by installing an ergonomic chair',
          'Packet sniffing — prevented by using a USB-C cable',
        ],
        correctIndex: 0,
        hint: 'Criminals retrieve personal financial mail directly from bins.',
        explanation:
          'Cross-cut shredding paper statements and switching to secure paperless banking eliminates the physical trail exploited by dumpster divers.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.7-Q08',
        type: 'multi-select',
        difficulty: 'core',
        prompt:
          'Select ALL THREE positive ways a GCSE student can actively protect and improve their digital footprint before applying for apprenticeships or university.',
        options: [
          'Search their own name on search engines and delete or tighten privacy settings on old embarrassing public posts',
          'Create a professional profile or portfolio showcasing real coursework, skills, and community achievements',
          'Think before posting—avoiding offensive language, oversharing home locations, or tagging others without consent',
          'Share their login password publicly so friends can post positive comments for them',
          'Disable all antivirus software to speed up social media uploads',
        ],
        correctIndices: [0, 1, 2],
        hint: 'Auditing old posts, curating positive achievements, and guarding privacy keep an online identity career-ready.',
        explanation:
          'Proactive digital-footprint hygiene combines auditing existing public traces, locking down privacy controls, and showcasing genuine achievements professionally.',
        marks: 2,
      },
      {
        id: 'ICT-1.3.7-Q09',
        type: 'mcq',
        difficulty: 'exam-challenge',
        scenario:
          'A freelance photographer uses the same personal Instagram login for both family messaging and client bookings, with no separate admin roles and a weak reused password. An attacker hacks the account and messages all 12,000 clients demanding fake "booking deposits".',
        prompt:
          'Which specific risk of blending personal and business social profiles is illustrated here?',
        options: [
          'Legal and security risk — compromising a single personal account exposes client trust, business revenue, and personal messages simultaneously without enterprise security controls',
          'Loss of microwave line-of-sight',
          'Excessive use of Run-Length Encoding',
          'Violation of the Display Screen Equipment Regulations',
        ],
        correctIndex: 0,
        hint: 'Mixing personal login security with commercial client operations magnifies breach fallout.',
        explanation:
          'Separate business accounts with MFA, dedicated admin permissions, and professional governance isolate business operations and reduce both security and legal/reputational liability.',
        marks: 1,
      },
      {
        id: 'ICT-1.3.7-Q10',
        type: 'short-answer',
        difficulty: 'exam-challenge',
        scenario:
          'A passionate baker starts selling custom celebration cakes from her town and currently advertises exclusively from her personal social media account, where she also posts daily family updates and strong political views.',
        prompt:
          'Explain the difference between an active and passive digital footprint (2 marks), then advise the baker on TWO specific risks of using her personal social media profile for her cake business (2 marks). (4 marks)',
        placeholder:
          'Define active vs passive footprint clearly, then explain two distinct risks for the baker (e.g. privacy, professionalism, conflicting interests, limited reach/analytics)...',
        modelAnswer:
          'An active digital footprint consists of data deliberately shared by the user (such as cake photos, comments, and status updates), whereas a passive digital footprint is collected automatically without deliberate input (such as IP addresses, tracking cookies, and browsing/location logs). Risks for the baker: (1) Loss of personal privacy — strangers and cake customers can view daily family updates and personal details about her home life; (2) Conflicting interests and lack of professionalism — strong personal political posts sitting alongside cake adverts can alienate potential customers and make the bakery appear unprofessional (limited business reach/analytics, brand inconsistency, or legal/security risks are equally valid).',
        markScheme: [
          {
            id: 'ms1',
            point: 'Defines active digital footprint: data deliberately/intentionally posted or shared online by the user (with example)',
            keywords: ['active', 'deliberate', 'intentionally', 'post', 'share', 'upload', 'comment'],
            marks: 1,
          },
          {
            id: 'ms2',
            point: 'Defines passive digital footprint: data collected automatically behind the scenes without deliberate sharing (e.g. cookies, IP, browsing/location history)',
            keywords: ['passive', 'automatic', 'cookie', 'ip', 'background', 'track', 'without knowing', 'history'],
            marks: 1,
          },
          {
            id: 'ms3',
            point:
              'Business risk #1 linked to baker (e.g., loss of family privacy OR conflicting political views alienating customers)',
            keywords: ['privacy', 'family', 'politic', 'conflict', 'alienat', 'offend'],
            marks: 1,
          },
          {
            id: 'ms4',
            point:
              'Business risk #2 distinct from #1 (e.g., lack of professionalism, brand inconsistency, limited reach/missing analytics & ads, or legal/account security risk)',
            keywords: ['professional', 'inconsisten', 'reach', 'analytic', 'advert', 'security', 'legal', 'hack', 'brand'],
            marks: 1,
          },
        ],
        hint: 'Contrast deliberate sharing (active) vs automatic tracking (passive), then pick two concrete risks directly tied to her daily family updates and political posts.',
        explanation:
          'Clear active/passive definitions paired with two context-specific business profile risks satisfy every WJEC marking point for section 1.3.7.',
        marks: 4,
      },
    ],
  },
]
