export type LangCode = 'en-IN' | 'ta-IN' | 'kn-IN' | 'hi-IN';

export interface AppStrings {
  brandName: string;
  groupName: string;
  // Top bar & nav
  openVoiceHelper: string;
  openGroupPortal: string;
  openVoiceChat: string;
  backToHome: string;
  signOut: string;
  adminConsole: string;
  liveDashboard: string;
  openLiveDashboard: string;
  liveSynced: string;
  // Intro page
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPhotoCaption: string;
  heroStat1Label: string;
  heroStat1Value: string;
  heroStat2Label: string;
  heroStat2Value: string;
  heroStat3Label: string;
  heroStat3Value: string;
  workflowEyebrow: string;
  workflowHeading: string;
  workflowIntro: string;
  card1Tag: string;
  card1Title: string;
  card1Desc: string;
  card2Tag: string;
  card2Title: string;
  card2Desc: string;
  card3Tag: string;
  card3Title: string;
  card3Desc: string;
  card4Tag: string;
  card4Title: string;
  card4Desc: string;
  portalShowcaseTag: string;
  portalShowcaseTitle: string;
  portalShowcaseDesc: string;
  portalPoint1: string;
  portalPoint2: string;
  portalPoint3: string;
  portalPhotoCaption: string;
  voiceShowcaseTag: string;
  voiceShowcaseTitle: string;
  voiceShowcaseDesc: string;
  voicePoint1: string;
  voicePoint2: string;
  voicePoint3: string;
  voicePhotoCaption: string;
  ctaBannerTitle: string;
  ctaBannerDesc: string;
  // Login page
  loginTitle: string;
  loginSubtitle: string;
  quickFillRole: string;
  roleAdmin: string;
  roleLeader: string;
  roleMember: string;
  emailLabel: string;
  passwordLabel: string;
  continueBtn: string;
  signingIn: string;
  // Admin page
  adminTitle: string;
  signedInAs: string;
  groupRulesTitle: string;
  groupRulesSubtitle: string;
  resetDemoData: string;
  ruleWorkSharedTitle: string;
  ruleWorkSharedValue: string;
  ruleFreshStartTitle: string;
  ruleFreshStartValue: string;
  ruleMinWageTitle: string;
  ruleMinWageValue: string;
  ruleGroupSavingsTitle: string;
  ruleGroupSavingsValue: string;
  ourGroupMembers: string;
  colMember: string;
  colRole: string;
  colSkills: string;
  colPhonePrivacy: string;
  colAvailability: string;
  sharedFamilyPhone: string;
  personalPhone: string;
  available: string;
  unavailableUntouched: string;
  groupActivityLog: string;
  // Dashboard & Workspace
  dashboardTitle: string;
  workReliability: string;
  cutting: string;
  stitching: string;
  finishing: string;
  workspaceTitle: string;
  activeOrder: string;
  sec1Title: string;
  underpriced: string;
  safePrice: string;
  labourPerPiece: string;
  buyerOffer: string;
  safeMinPrice: string;
  quote15: string;
  materials: string;
  expensesSavings: string;
  totalWagePool: string;
  sec2Title: string;
  sec2Subtitle: string;
  guaranteedMinPrefix: string;
  piecesUnit: string;
  floorProtected: string;
  reliabilityLabel: string;
  groupApprovalPrompt: string;
  saveGroupApproval: string;
  sec3Title: string;
  calculatePay: string;
  exportLokos: string;
  noDeliveriesYet: string;
  statusSubmitted: string;
  statusNeedsSecondCheck: string;
  statusPaidConfirmed: string;
  statusVerified: string;
  verifyBtn: string;
  secondCheckBtn: string;
  questionsTitle: string;
  questionsSafeNote: string;
  // WhatsApp Voice Helper
  waHelperTitle: string;
  waHelperSubtitle: string;
  waTab1: string;
  waTab1Desc: string;
  waTab2: string;
  waTab2Desc: string;
  waTab3: string;
  waTab3Desc: string;
  waTab4: string;
  waTab4Desc: string;
  waOnline: string;
  waE2E: string;
  waPlaceholder: string;
  waListening: string;
  waStopSend: string;
  waPlayLabel: string;
  waPlaying: string;
  // Streamlined 4-Step Dashboard Flow
  step1Title: string;
  step1Sub: string;
  step2Title: string;
  step2Sub: string;
  step3Title: string;
  step3Sub: string;
  step4Title: string;
  step4Sub: string;
  activeStepBadge: string;
  fairPriceApprovedBadge: string;
  colTrackRecord: string;
  colAssignedPieces: string;
  colStatus: string;
  nobodyLeftOutNote: string;
  qualityCheckCol: string;
  payoutConfirmCol: string;
  rotatingCheckerLabel: string;
  checkedLabel: string;
  waitingSecondSister: string;
  waitingVoicePin: string;
  provisionalLabel: string;
  confirmedCheck: string;
  disputesCountLabel: string;
  // Additional localized labels for 100% parity
  orderLabel: string;
  overheadLabel: string;
  groupReserveLabel: string;
  netLabourLabel: string;
  minFloorLabel: string;
  pcsUnit: string;
  perPieceUnit: string;
  costSheetTitle: string;
  leaderOperatorLabel: string;
  waStage1Placeholder: string;
  waStage2Placeholder: string;
  waStage3Placeholder: string;
  waStage4Placeholder: string;
  allSistersFilter: string;
  onLeaveFilter: string;
  sharedPhoneFilter: string;
  workShareSplitDesc: string;
  qualityPayoutDesc: string;
  savedForNextOrder: string;
  rotationCreditLabel: string;
  belowFloorLabel: string;
  equalLabel: string;
  trustLabel: string;
  unlockPayoutBtn: string;
  confirmPayoutBtn: string;
  payoutConfirmedBadge: string;
  yesConfirmBtn: string;
  approvedAllocatedNote: string;
  underpricedWarningTitle: string;
  updateOfferToBtn: string;
  confirmAnywayBtn: string;
  pointsEarnedLabel: string;
  rateLabel: string;
  totalLabel: string;
  enterPinLabel: string;
  costShortfallLabel: string;
  totalWagesForSisters: string;
  recordCounterOfferLink: string;
  workQualityCheckTitle: string;
  pendingLabel: string;
  verifiedTierALabel: string;
  verifyWithPriyaBtn: string;
  payoutVoicePinTitle: string;
  safeRecheckTitle: string;
  safeRecheckBanner: string;
  noQuestionsYet: string;
  chipStage1A: string;
  chipStage1B: string;
  chipStage2A: string;
  chipStage2B: string;
  chipStage3A: string;
  chipStage3B: string;
  chipStage4A: string;
  chipCheckAllPayouts: string;
  chipCheckActiveQuestions: string;
  selectOrderPlaceholder: string;
  waEmptyOrderPrompt: string;
  waNeedOrderFirst: string;
  dashEmptyOrderTitle: string;
  dashEmptyOrderDesc: string;
}

const EN: AppStrings = {
  brandName: 'SakhiSetu',
  groupName: 'Kaveri Pengal SHG',
  openVoiceHelper: 'WhatsApp Voice Helper',
  openGroupPortal: 'Open Group Portal',
  openVoiceChat: 'Open Voice Chat',
  backToHome: 'Back to Home',
  signOut: 'Sign Out',
  adminConsole: 'Group Settings',
  liveDashboard: 'Group Dashboard',
  openLiveDashboard: 'Open Group Dashboard',
  liveSynced: 'Live Synced',
  heroBadge: "Kaveri Pengal Women's Collective · Digital Ledger & Voice Bridge",
  heroTitle: 'Fair work and honest pay, in your own voice.',
  heroSubtitle:
    'SakhiSetu connects your tailoring collective with clear order costing, equal-floor work sharing, rotating quality checks, and private voice pay confirmation—so every sister knows her work and wages are protected.',
  heroPhotoCaption: 'Woman artisan spinning yarn at a Kasaragod handloom unit in South India',
  heroStat1Label: 'Wage Floor',
  heroStat1Value: '₹60 / piece minimum',
  heroStat2Label: 'Work Split',
  heroStat2Value: '50% equal + 50% reliability',
  heroStat3Label: 'Voice Languages',
  heroStat3Value: 'EN · தமிழ் · ಕನ್ನಡ · हिन्दी',
  workflowEyebrow: 'What SakhiSetu Does',
  workflowHeading: 'Four safeguards built for every order from quote to payout',
  workflowIntro:
    'Every rupee and every piece is calculated with transparent group rules—combining a live web dashboard for leaders with a simple voice chat for members.',
  card1Tag: 'Step 01 · Costing Guardrail',
  card1Title: 'Fair Price Check',
  card1Desc:
    'Calculates cloth, trim, expenses, and 5% group savings before accepting a buyer offer—warning the group if wages drop below ₹60 per piece and suggesting a safe counter-quote.',
  card2Tag: 'Step 02 · Shared Work',
  card2Title: 'Fair Work for Every Sister',
  card2Desc:
    'Divides half of every order equally across available members and half by track record. Beginners start protected at 60%, and taking leave never harms your standing.',
  card3Tag: 'Step 03 · Shared-Phone Privacy',
  card3Title: 'Your Pay, Your Secret PIN',
  card3Desc:
    'Even on a shared family phone, only you can hear your earnings read aloud in your language after speaking or entering your private 4-digit voice PIN.',
  card4Tag: 'Step 04 · Safe Governance',
  card4Title: 'Safe to Speak Up & Export',
  card4Desc:
    'Rotating peer checkers prevent self-grading, downgraded pieces need a second sister to confirm, raising a question never lowers your work score, and ledgers export straight to LokOS.',
  portalShowcaseTag: 'Web Portal · Group Dashboard & Federation Console',
  portalShowcaseTitle: 'See every order, piece count, and peer check in one calm ledger',
  portalShowcaseDesc:
    'Leaders and federation staff use the Group Portal to verify buyer pricing, review member piece allocations, record rotating quality grades, resolve disputes safely, and download LokOS-ready CSV or JSON payout reports.',
  portalPoint1: 'Instant underpricing alerts with 15% margin counter-quote suggestions',
  portalPoint2: 'Rotating checker roster with mandatory second confirmation for Tier C or rejections',
  portalPoint3: 'One-click LokOS ledger export and full group activity audit trail',
  portalPhotoCaption: 'Indian handloom weaver checking warp threads and colour patterns on her loom',
  voiceShowcaseTag: 'Voice Helper · WhatsApp-Style Multilingual Assistant',
  voiceShowcaseTitle: 'Report finished pieces or hear your payout simply by speaking',
  voiceShowcaseDesc:
    'Members do not need spreadsheets or complex menus. Open the Voice Chat to speak or type in Tamil, Kannada, Hindi, or English—updates sync live to the Group Dashboard in real time.',
  voicePoint1: 'Log new buyer orders or report completed pieces in plain conversation',
  voicePoint2: 'Enter your 4-digit Voice PIN (demo: 1234) to hear and confirm your exact pay',
  voicePoint3: 'Flag any count or wage mismatch with zero penalty to future work allocations',
  voicePhotoCaption: 'Local textile artisan operating a traditional wooden handloom in Assam',
  ctaBannerTitle: 'Explore the live SHG ledger or try a voice conversation',
  ctaBannerDesc:
    'Sign into the Group Portal as a Federation Helper, Group Leader, or Member—or open the WhatsApp Voice Helper side by side to watch changes sync live.',
  loginTitle: 'Welcome to SakhiSetu',
  loginSubtitle: 'Sign in to view your group orders, work share, and pay',
  quickFillRole: 'Choose who is signing in:',
  roleAdmin: 'Federation Helper',
  roleLeader: 'Leader: Sunita Devi',
  roleMember: 'Member: Meena',
  emailLabel: 'Email',
  passwordLabel: 'Password',
  continueBtn: 'Continue',
  signingIn: 'Signing in...',
  adminTitle: 'Group Settings & Members',
  signedInAs: 'Signed in as',
  groupRulesTitle: 'Our Group Rules',
  groupRulesSubtitle: 'Set together by Kaveri Pengal SHG sisters.',
  resetDemoData: 'Reset Demo Data',
  ruleWorkSharedTitle: 'How Work is Shared',
  ruleWorkSharedValue: 'Half equal for all, half by track record',
  ruleFreshStartTitle: 'Fresh Start Rule',
  ruleFreshStartValue: 'New members start at 60%; 3 good orders restore any dip',
  ruleMinWageTitle: 'Minimum Daily Wage Floor',
  ruleMinWageValue: '₹60 / piece',
  ruleGroupSavingsTitle: 'Group Savings',
  ruleGroupSavingsValue: '5% of order value',
  ourGroupMembers: 'Our Group Members (12 Sisters)',
  colMember: 'Sister',
  colRole: 'Role',
  colSkills: 'Skills',
  colPhonePrivacy: 'Phone Privacy',
  colAvailability: 'Availability',
  sharedFamilyPhone: 'Shared Family Phone (PIN Protected)',
  personalPhone: 'Personal Phone',
  available: 'Available',
  unavailableUntouched: 'On Leave (Work record safe)',
  groupActivityLog: 'Recent Group Activity',
  dashboardTitle: 'Group Dashboard',
  workReliability: 'Work Reliability',
  cutting: 'Cutting',
  stitching: 'Stitching',
  finishing: 'Finishing',
  workspaceTitle: 'Active Order Workspace',
  activeOrder: 'Active Order',
  sec1Title: '1. Order Cost & Price Check',
  underpriced: 'Price Too Low',
  safePrice: 'Fair Price',
  labourPerPiece: 'Wages / piece',
  buyerOffer: 'Buyer Offer',
  safeMinPrice: 'Safe Minimum',
  quote15: 'Suggested Quote',
  materials: 'Cloth & Materials',
  expensesSavings: 'Expenses & Group Savings',
  totalWagePool: 'Total Wages for Sisters',
  sec2Title: '2. Fair Work Split (12 Sisters)',
  sec2Subtitle: 'Half shared equally, half by steady work record.',
  guaranteedMinPrefix: 'Every available sister is guaranteed at least',
  piecesUnit: 'pieces',
  floorProtected: 'Minimum Protected',
  reliabilityLabel: 'Reliability',
  groupApprovalPrompt: 'Enter group approval reason...',
  saveGroupApproval: 'Save with Group Approval',
  sec3Title: '3. Quality Check, Pay & Questions',
  calculatePay: 'Calculate Pay',
  exportLokos: 'Export to LokOS',
  noDeliveriesYet: 'No finished work submitted for this order yet.',
  statusSubmitted: 'Submitted',
  statusNeedsSecondCheck: 'Needs 2nd Member Check',
  statusPaidConfirmed: 'Paid & Confirmed ("Haan")',
  statusVerified: 'Verified',
  verifyBtn: 'Verify Good (A)',
  secondCheckBtn: '2nd Check → B',
  questionsTitle: 'Questions & Checks',
  questionsSafeNote: 'Asking a question never reduces your future work.',
  waHelperTitle: 'WhatsApp Voice Helper',
  waHelperSubtitle: 'Speak or type your own message — the Group Dashboard updates live.',
  waTab1: '1. New Order',
  waTab1Desc: 'Leader sends an order by voice or text (item, count, days/weeks, buyer price).',
  waTab2: '2. Finished Work',
  waTab2Desc: 'Member shares how many pieces she finished for the active order.',
  waTab3: '3. My Pay',
  waTab3Desc: 'Member checks her pay privately with her 4-digit Voice PIN and confirms.',
  waTab4: '4. Ask a Question',
  waTab4Desc: 'Member asks to re-check a count or grade safely without losing future work.',
  waOnline: 'online',
  waE2E: 'Messages are private. Only you and your group records can see your pay.',
  waPlaceholder: 'Speak or type a message...',
  waListening: 'Listening',
  waStopSend: 'Stop & Send',
  waPlayLabel: 'Play Read-Back',
  waPlaying: 'Playing...',
  step1Title: '1. Order & Fair Price Check',
  step1Sub: 'Checks materials and fair wages.',
  step2Title: '2. Fair Work Sharing',
  step2Sub: 'Every sister gets a guaranteed minimum share.',
  step3Title: '3. Quality & Counting',
  step3Sub: 'Verified by rotating checker Priya.',
  step4Title: '4. Confirm & Payout',
  step4Sub: 'Secret Voice PIN + voice confirmation ("Haan").',
  activeStepBadge: 'Active',
  fairPriceApprovedBadge: '✓ Fair Price Approved',
  colTrackRecord: 'Work Track Record',
  colAssignedPieces: 'Assigned Pieces',
  colStatus: 'Status',
  nobodyLeftOutNote: 'Nobody is left out.',
  qualityCheckCol: 'Quality Check',
  payoutConfirmCol: 'Payout & Confirmation',
  rotatingCheckerLabel: 'Rotating Checker',
  checkedLabel: 'Checked',
  waitingSecondSister: 'Waiting for 2nd sister check',
  waitingVoicePin: 'Waiting for Voice PIN',
  provisionalLabel: 'Provisional',
  confirmedCheck: 'Confirmed ✓',
  disputesCountLabel: 'Active Disputes',
  orderLabel: 'Order',
  overheadLabel: 'Overhead / piece',
  groupReserveLabel: 'Group Reserve (5%)',
  netLabourLabel: 'Net Labour / piece',
  minFloorLabel: 'Min Floor',
  pcsUnit: 'pcs',
  perPieceUnit: '/ pc',
  costSheetTitle: 'Cost Sheet',
  leaderOperatorLabel: 'Leader: Sunita Devi',
  waStage1Placeholder: 'e.g. "150 cotton kurtas @ 200" or "reduced to 150"',
  waStage2Placeholder: 'e.g. "Meena completed 14 stitching pieces" or "Priya verified Meena\'s 14 pieces"',
  waStage3Placeholder: 'e.g. "How much did Meena earn?" or "Yes, confirm"',
  waStage4Placeholder: 'e.g. "Asha says count is 22, not 20 — dispute!"',
  allSistersFilter: 'All Sisters',
  onLeaveFilter: 'On Leave',
  sharedPhoneFilter: 'Shared Phone',
  workShareSplitDesc: 'Half of every order is shared equally among available sisters and half by reliability.',
  qualityPayoutDesc: "Review submitted pieces with a rotating peer checker, then calculate and confirm each sister's payout.",
  savedForNextOrder: 'Saved for next order',
  rotationCreditLabel: 'Rotation Credit +1',
  belowFloorLabel: 'Below Floor',
  equalLabel: 'equal',
  trustLabel: 'trust',
  unlockPayoutBtn: 'Unlock Payout',
  confirmPayoutBtn: 'Confirm Payout',
  payoutConfirmedBadge: 'Payout Confirmed ✓',
  yesConfirmBtn: 'Yes, confirm',
  approvedAllocatedNote: '✓ Approved & Allocated to 12 Members',
  underpricedWarningTitle: 'Underpriced — Quote at least',
  updateOfferToBtn: '✎ Update Offer to',
  confirmAnywayBtn: '✓ Confirm & Accept Anyway',
  pointsEarnedLabel: 'Points earned:',
  rateLabel: 'Rate:',
  totalLabel: 'Total:',
  enterPinLabel: 'Enter 4-digit Voice PIN (1234)',
  costShortfallLabel: 'Cost Shortfall',
  totalWagesForSisters: 'Total Wages for Sisters',
  recordCounterOfferLink: 'Record Buyer Counter-Offer / Group Override',
  workQualityCheckTitle: 'Work & Peer Quality Check',
  pendingLabel: 'Pending',
  verifiedTierALabel: 'Verified Tier A',
  verifyWithPriyaBtn: 'Verify (Priya)',
  payoutVoicePinTitle: 'Payout & Voice PIN',
  safeRecheckTitle: 'Safe Re-Check & Questions',
  safeRecheckBanner: 'Asking a question never reduces your trust score or future work',
  noQuestionsYet: 'No re-check questions logged for this order yet.',
  chipStage1A: '150 cotton kurtas @ 220 in 3 weeks',
  chipStage1B: 'Reduce price to 195',
  chipStage2A: 'Meena completed 13 pieces',
  chipStage2B: "Priya verified Meena's 13 pieces",
  chipStage3A: "Check Meena's pay",
  chipStage3B: 'Confirm payout PIN 1234 — Haan',
  chipStage4A: 'Asha says count is 14, not 12 — re-check',
  chipCheckAllPayouts: 'Check all payouts',
  chipCheckActiveQuestions: 'Check active questions',
  selectOrderPlaceholder: 'Select an active order — or send a new one below',
  waEmptyOrderPrompt: "No active order selected. Send a new order by voice or text (e.g., '150 cotton kurtas @ 220 in 3 weeks') or pick an existing order from the top menu.",
  waNeedOrderFirst: 'Create or select an order in 1. New Order first.',
  dashEmptyOrderTitle: 'No Active Order Selected',
  dashEmptyOrderDesc: 'Choose an existing order from the top menu, or send a new order via the WhatsApp Voice Helper to see live costing, fair work sharing, and payouts.',
};

const TA: AppStrings = {
  brandName: 'சகிசேது (SakhiSetu)',
  groupName: 'காவேரி பெண்கள் சுயஉதவிக் குழு',
  openVoiceHelper: 'வாட்ஸ்அப் குரல் உதவி',
  openGroupPortal: 'குழு பக்கத்தைத் திற',
  openVoiceChat: 'குரல் உரையாடல் திற',
  backToHome: 'முகப்புக்குத் திரும்பு',
  signOut: 'வெளியேறு',
  adminConsole: 'குழு அமைப்புகள்',
  liveDashboard: 'குழுப் பலகை',
  openLiveDashboard: 'குழுப் பலகையைத் திற',
  liveSynced: 'நேரடி இணைப்பு',
  heroBadge: 'காவேரி பெண்கள் குழு · டிஜிட்டல் கணக்கு & குரல் பாலம்',
  heroTitle: 'உங்கள் குரலிலேயே நியாயமான வேலையும் நேர்மையான கூலியும்.',
  heroSubtitle:
    'ஆர்டர் செலவைச் சரிபார்க்க, வேலையைச் சமமாகப் பகிர, சுழற்சி தரப் பரிசோதனை நடத்த, மற்றும் உங்கள் சம்பளத்தை ரகசிய குரல் PIN மூலம் உறுதிப்படுத்த சகிசேது உதவுகிறது.',
  heroPhotoCaption: 'தென்னிந்தியாவின் காசர்கோடு கைத்தறி அலகில் நூல் நூற்கும் பெண் கலைஞர்',
  heroStat1Label: 'குறைந்தபட்ச கூலி',
  heroStat1Value: '₹60 / துணி',
  heroStat2Label: 'வேலைப் பகிர்வு',
  heroStat2Value: '50% சமம் + 50% நம்பகத்தன்மை',
  heroStat3Label: 'குரல் மொழிகள்',
  heroStat3Value: 'EN · தமிழ் · ಕನ್ನಡ · हिन्दी',
  workflowEyebrow: 'சகிசேது செய்யும் பணிகள்',
  workflowHeading: 'ஆர்டர் முதல் சம்பளம் வரை நான்கு பாதுகாப்புகள்',
  workflowIntro:
    'தலைவிகளுக்கான நேரடி இணையப் பலகையும், உறுப்பினர்களுக்கான எளிய குரல் உரையாடலும் இணைந்து ஒவ்வொரு ரூபாயையும் வெளிப்படையாகக் கணக்கிடுகின்றன.',
  card1Tag: 'படி 01 · விலை பாதுகாப்பு',
  card1Title: 'நியாய விலை சரிபார்ப்பு',
  card1Desc:
    'துணி, செலவு மற்றும் 5% குழு சேமிப்பை ஆர்டர் எடுக்கும் முன்பே கணக்கிட்டு, கூலி ₹60-க்கு கீழ் குறைந்தால் எச்சரித்து பாதுகாப்பான விலையைப் பரிந்துரைக்கிறது.',
  card2Tag: 'படி 02 · சம பகிர்வு',
  card2Title: 'ஒவ்வொரு சகோதரிக்கும் நியாயப் பங்கு',
  card2Desc:
    'வேலையின் பாதி அனைவருக்கும் சமமாகவும், மீதி பாதி செயல்பாட்டின் அடிப்படையிலும் பகிரப்படுகிறது. விடுப்பு எடுத்தாலும் உங்கள் மதிப்பு குறையாது.',
  card3Tag: 'படி 03 · போன் பாதுகாப்பு',
  card3Title: 'உங்கள் சம்பளம், உங்கள் ரகசிய PIN',
  card3Desc:
    'குடும்பத்தில் ஒரே போன் இருந்தாலும், 4 இலக்க குரல் PIN சொன்ன பிறகே உங்கள் மொழியில் சம்பள விவரம் ஒலிக்கும்.',
  card4Tag: 'படி 04 · பாதுகாப்பான தணிக்கை',
  card4Title: 'தைரியமாகக் கேள்வி & LokOS ஏற்றுமதி',
  card4Desc:
    'சுழற்சி தரச் சரிபார்ப்பும், 2-வது உறுப்பினர் உறுதியும் உள்ளன. கேள்வி கேட்பதால் வேலை குறையாது; கணக்குகளை LokOS-க்கு ஏற்றுமதி செய்யலாம்.',
  portalShowcaseTag: 'இணையப் பலகை · குழு டாஷ்போர்டு & நிர்வாகம்',
  portalShowcaseTitle: 'ஒவ்வொரு ஆர்டரும், துணி எண்ணிக்கையும் ஒரே தெளிவான ஏட்டில்',
  portalShowcaseDesc:
    'குழுத் தலைவிகளும் கூட்டமைப்பு உதவியாளர்களும் வாங்குபவர் விலையைச் சரிபார்க்க, வேலைப் பங்கைப் பார்க்க, தரச் சான்று அளிக்க மற்றும் LokOS அறிக்கையைப் பதிவிறக்க குழு பக்கத்தைப் பயன்படுத்துகின்றனர்.',
  portalPoint1: 'விலை குறைவான ஆர்டர்களுக்கு உடனடி எச்சரிக்கையும் 15% லாபப் பரிந்துரையும்',
  portalPoint2: 'தரம் குறைந்தால் இரண்டாவது சகோதரியின் கட்டாய உறுதிப்படுத்தல்',
  portalPoint3: 'LokOS CSV/JSON ஏற்றுமதி மற்றும் முழு குழு செயல்பாட்டுப் பதிவு',
  portalPhotoCaption: 'பாரம்பரிய கைத்தறியில் நூல் மற்றும் வண்ண வடிவங்களைச் சரிபார்க்கும் நெசவாளர்',
  voiceShowcaseTag: 'குரல் உதவி · வாட்ஸ்அப் போன்ற பன்மொழி உதவியாளர்',
  voiceShowcaseTitle: 'பேசியே முடித்த துணிகளைப் பதியுங்கள், சம்பளத்தைக் கேளுங்கள்',
  voiceShowcaseDesc:
    'சிக்கலான படிவங்கள் தேவையில்லை. தமிழ், கன்னடம், இந்தி அல்லது ஆங்கிலத்தில் குரல் அல்லது உரையாகப் பேசுங்கள் — குழுப் பலகை உடனுக்குடன் மாறும்.',
  voicePoint1: 'புதிய ஆர்டர் விவரம் அல்லது முடித்த துணிகளின் எண்ணிக்கையை எளிதாகப் பதியலாம்',
  voicePoint2: '4 இலக்க குரல் PIN (டெமோ: 1234) மூலம் உங்கள் சம்பளத்தைக் கேட்டு உறுதிப்படுத்தலாம்',
  voicePoint3: 'எண்ணிக்கை அல்லது கூலியில் சந்தேகம் இருந்தால் வேலைப் பங்கு குறையாமல் கேட்கலாம்',
  voicePhotoCaption: 'அசாமில் பாரம்பரிய மரக் கைத்தறியில் பணியாற்றும் உள்ளூர் நெசவுக் கலைஞர்',
  ctaBannerTitle: 'குழுப் பலகையைப் பாருங்கள் அல்லது குரல் உரையாடலை முயற்சியுங்கள்',
  ctaBannerDesc:
    'தலைவி, உறுப்பினர் அல்லது கூட்டமைப்பு உதவியாளராக உள்நுழையுங்கள் — அல்லது வாட்ஸ்அப் குரல் உதவியைத் திறந்து நேரடி மாற்றத்தைப் பாருங்கள்.',
  loginTitle: 'சகிசேதுவிற்கு நல்வரவு',
  loginSubtitle: 'குழு ஆர்டர்கள், வேலைப் பங்கு மற்றும் சம்பளத்தைப் பார்க்க உள்நுழையவும்',
  quickFillRole: 'யார் உள்நுழைகிறார்கள் என்பதைத் தேர்ந்தெடுக்கவும்:',
  roleAdmin: 'கூட்டமைப்பு உதவியாளர்',
  roleLeader: 'தலைவி: சுனிதா தேவி',
  roleMember: 'உறுப்பினர்: மீனா',
  emailLabel: 'மின்னஞ்சல்',
  passwordLabel: 'கடவுச்சொல்',
  continueBtn: 'தொடரவும்',
  signingIn: 'உள்நுழைகிறது...',
  adminTitle: 'குழு அமைப்புகள் & உறுப்பினர்கள்',
  signedInAs: 'உள்நுழைந்தவர்:',
  groupRulesTitle: 'நமது குழு விதிகள்',
  groupRulesSubtitle: 'காவேரி பெண்கள் குழு சகோதரிகள் இணைந்து அமைத்தவை.',
  resetDemoData: 'டெமோவை மீட்டமை',
  ruleWorkSharedTitle: 'வேலை பகிரும் முறை',
  ruleWorkSharedValue: 'பாதி அனைவருக்கும் சமம், பாதி செயல்பாட்டின் அடிப்படையில்',
  ruleFreshStartTitle: 'புதிய தொடக்க விதி',
  ruleFreshStartValue: 'புதியவர்கள் 60% இல் தொடங்குவர்; 3 நல்ல ஆர்டர்கள் மதிப்பை உயர்த்தும்',
  ruleMinWageTitle: 'குறைந்தபட்ச கூலி வரம்பு',
  ruleMinWageValue: '₹60 / துணி',
  ruleGroupSavingsTitle: 'குழு சேமிப்பு',
  ruleGroupSavingsValue: 'ஆர்டர் மதிப்பில் 5%',
  ourGroupMembers: 'நமது குழு உறுப்பினர்கள் (12 சகோதரிகள்)',
  colMember: 'சகோதரி',
  colRole: 'பொறுப்பு',
  colSkills: 'திறன்கள்',
  colPhonePrivacy: 'போன் பாதுகாப்பு',
  colAvailability: 'வருகை நிலை',
  sharedFamilyPhone: 'குடும்பப் பொது போன் (PIN பாதுகாப்பு)',
  personalPhone: 'தனிப்பட்ட போன்',
  available: 'வேலைக்குத் தயார்',
  unavailableUntouched: 'விடுப்பு (வேலைப் பதிவு பாதுகாப்பானது)',
  groupActivityLog: 'சமீபத்திய குழு நிகழ்வுகள்',
  dashboardTitle: 'குழுப் பலகை',
  workReliability: 'வேலை நம்பகத்தன்மை',
  cutting: 'வெட்டுதல்',
  stitching: 'தைத்தல்',
  finishing: 'முடித்தல்',
  workspaceTitle: 'செயலில் உள்ள ஆர்டர்',
  activeOrder: 'ஆர்டர்',
  sec1Title: '1. ஆர்டர் செலவு & விலை சரிபார்ப்பு',
  underpriced: 'விலை குறைவு',
  safePrice: 'நியாய விலை',
  labourPerPiece: 'கூலி / துணி',
  buyerOffer: 'வாங்குபவர் விலை',
  safeMinPrice: 'பாதுகாப்பான குறைந்தபட்சம்',
  quote15: 'பரிந்துரைக்கப்பட்ட விலை',
  materials: 'துணி & பொருட்கள்',
  expensesSavings: 'செலவு & குழு சேமிப்பு',
  totalWagePool: 'சகோதரிகளுக்கான மொத்த கூலி',
  sec2Title: '2. நியாய வேலைப் பங்கீடு (12 சகோதரிகள்)',
  sec2Subtitle: 'பாதி சமமாகவும், பாதி நம்பகத்தன்மையின் அடிப்படையிலும்.',
  guaranteedMinPrefix: 'ஒவ்வொரு சகோதரிக்கும் குறைந்தது',
  piecesUnit: 'துணிகள்',
  floorProtected: 'குறைந்தபட்சம் பாதுகாக்கப்பட்டது',
  reliabilityLabel: 'நம்பகத்தன்மை',
  groupApprovalPrompt: 'குழு ஒப்புதல் காரணத்தை எழுதவும்...',
  saveGroupApproval: 'குழு ஒப்புதலுடன் சேமி',
  sec3Title: '3. தரச் சரிபார்ப்பு, கூலி & கேள்விகள்',
  calculatePay: 'கூலி கணக்கிடு',
  exportLokos: 'LokOS-க்கு ஏற்றுமதி செய்',
  noDeliveriesYet: 'இந்த ஆர்டருக்கு இன்னும் முடித்த துணிகள் பதிவாகவில்லை.',
  statusSubmitted: 'சமர்ப்பிக்கப்பட்டது',
  statusNeedsSecondCheck: '2-வது உறுப்பினர் சரிபார்ப்பு தேவை',
  statusPaidConfirmed: 'சம்பளம் உறுதி ("ஆமாம்")',
  statusVerified: 'சரிபார்க்கப்பட்டது',
  verifyBtn: 'தரம் சரி (A)',
  secondCheckBtn: '2-வது சரிபார்ப்பு → B',
  questionsTitle: 'கேள்விகள் & சரிபார்ப்புகள்',
  questionsSafeNote: 'கேள்வி கேட்பதால் உங்கள் எதிர்கால வேலை ஒருபோதும் குறையாது.',
  waHelperTitle: 'வாட்ஸ்அப் குரல் உதவி',
  waHelperSubtitle: 'உங்கள் செய்தியைப் பேசுங்கள் அல்லது தட்டச்சு செய்யுங்கள் — குழுப் பலகை உடனே மாறும்.',
  waTab1: '1. புதிய ஆர்டர்',
  waTab1Desc: 'தலைவி ஆர்டர் விவரத்தை குரல் அல்லது உரையாக அனுப்புகிறார்.',
  waTab2: '2. முடித்த வேலை',
  waTab2Desc: 'உறுப்பினர் முடித்த துணிகளின் எண்ணிக்கையைத் தெரிவிக்கிறார்.',
  waTab3: '3. என் சம்பளம்',
  waTab3Desc: '4 இலக்க குரல் PIN மூலம் சம்பளத்தைக் கேட்டு உறுதிப்படுத்துகிறார்.',
  waTab4: '4. கேள்வி கேட்க',
  waTab4Desc: 'எதிர்கால வேலை குறையாமல் எண்ணிக்கை அல்லது தரத்தைச் சரிபார்க்கக் கேட்கிறார்.',
  waOnline: 'இணைப்பில் உள்ளது',
  waE2E: 'உங்கள் தகவல்கள் பாதுகாப்பானவை. உங்கள் சம்பளத்தை நீங்கள் மட்டுமே பார்க்க முடியும்.',
  waPlaceholder: 'பேசவும் அல்லது தட்டச்சு செய்யவும்...',
  waListening: 'கேட்கிறது',
  waStopSend: 'நிறுத்தி அனுப்பு',
  waPlayLabel: 'தமிழில் கேட்க',
  waPlaying: 'ஒலிக்கிறது...',
  step1Title: '1. ஆர்டர் & நியாய விலை',
  step1Sub: 'பொருட்கள் மற்றும் நியாயக் கூலியைச் சரிபார்க்கிறது.',
  step2Title: '2. நியாய வேலைப் பகிர்வு',
  step2Sub: 'ஒவ்வொரு சகோதரிக்கும் குறைந்தபட்சப் பங்கு உறுதி.',
  step3Title: '3. தரம் & எண்ணிக்கை',
  step3Sub: 'சுழற்சி சரிபார்ப்பாளர் பிரியா சரிபார்க்கிறார்.',
  step4Title: '4. உறுதி & கூலி பட்டுவாடா',
  step4Sub: 'ரகசிய குரல் PIN + குரல் சம்மதம் ("ஆமாம்").',
  activeStepBadge: 'செயலில்',
  fairPriceApprovedBadge: '✓ நியாய விலை ஏற்கப்பட்டது',
  colTrackRecord: 'வேலைப் பதிவு',
  colAssignedPieces: 'ஒதுக்கிய துணிகள்',
  colStatus: 'நிலை',
  nobodyLeftOutNote: 'யாருக்கும் வாய்ப்பு மறுக்கப்படாது.',
  qualityCheckCol: 'தரச் சரிபார்ப்பு',
  payoutConfirmCol: 'கூலி & உறுதிப்படுத்தல்',
  rotatingCheckerLabel: 'சுழற்சி சரிபார்ப்பாளர்',
  checkedLabel: 'சரிபார்க்கப்பட்டது',
  waitingSecondSister: '2-வது சகோதரி சரிபார்ப்புக்குக் காத்திருக்கிறது',
  waitingVoicePin: 'குரல் PIN-க்காகக் காத்திருக்கிறது',
  provisionalLabel: 'தற்காலிகம்',
  confirmedCheck: 'உறுதி ✓',
  disputesCountLabel: 'செயலில் உள்ள புகார்கள்',
  orderLabel: 'ஆர்டர்',
  overheadLabel: 'மேல்நிலைச் செலவு / துணி',
  groupReserveLabel: 'குழு சேமிப்பு (5%)',
  netLabourLabel: 'நிகர உழைப்பு / துணி',
  minFloorLabel: 'குறைந்தபட்ச வரம்பு',
  pcsUnit: 'துணிகள்',
  perPieceUnit: '/ துணி',
  costSheetTitle: 'செலவுப் பட்டியல்',
  leaderOperatorLabel: 'தலைவர்: சுனிதா தேவி',
  waStage1Placeholder: 'எ.கா. "150 பருத்தி குர்தாக்கள் @ 200" அல்லது "விலை 150 ஆகக் குறைக்கப்பட்டது"',
  waStage2Placeholder: 'எ.கா. "மீனா 14 தையல் துணிகளை முடித்தார்" அல்லது "பிரியா சரிபார்த்தார்"',
  waStage3Placeholder: 'எ.கா. "மீனா எவ்வளவு சம்பாதித்தார்?" அல்லது "ஆமாம், உறுதி"',
  waStage4Placeholder: 'எ.கா. "ஆஷா 22 துணிகள் செய்ததாகப் புகார்!"',
  allSistersFilter: 'அனைத்து சகோதரிகள்',
  onLeaveFilter: 'விடுப்பில் உள்ளோர்',
  sharedPhoneFilter: 'பகிர்ந்த தொலைபேசி',
  workShareSplitDesc: 'ஒவ்வொரு ஆர்டரிலும் பாதி சமமாகவும், பாதி நம்பகத்தன்மை அடிப்படையிலும் பகிரப்படுகிறது.',
  qualityPayoutDesc: 'சுழற்சி சரிபார்ப்பாளருடன் துணிகளைச் சரிபார்த்து, ஒவ்வொரு சகோதரியின் கூலியையும் உறுதிப்படுத்தவும்.',
  savedForNextOrder: 'அடுத்த ஆர்டருக்குச் சேமிக்கப்பட்டது',
  rotationCreditLabel: 'சுழற்சி முன்னுரிமை +1',
  belowFloorLabel: 'வரம்புக்குக் கீழ்',
  equalLabel: 'சமம்',
  trustLabel: 'நம்பிக்கை',
  unlockPayoutBtn: 'கூலியைத் திற',
  confirmPayoutBtn: 'கூலியை உறுதி செய்',
  payoutConfirmedBadge: 'கூலி உறுதி செய்யப்பட்டது ✓',
  yesConfirmBtn: 'ஆமாம், உறுதி',
  approvedAllocatedNote: '✓ ஒப்புதல் அளிக்கப்பட்டு 12 சகோதரிகளுக்குப் பகிரப்பட்டது',
  underpricedWarningTitle: 'குறைந்த விலை — குறைந்தது கேட்கவும்:',
  updateOfferToBtn: '✎ விலையை மாற்றுக:',
  confirmAnywayBtn: '✓ பரவாயில்லை, உறுதி செய்',
  pointsEarnedLabel: 'பெற்ற புள்ளிகள்:',
  rateLabel: 'விகிதம்:',
  totalLabel: 'மொத்தம்:',
  enterPinLabel: '4 இலக்க குரல் PIN உள்ளிடவும் (1234)',
  costShortfallLabel: 'செலவுப் பற்றாக்குறை',
  totalWagesForSisters: 'சகோதரிகளுக்கான மொத்தக் கூலி',
  recordCounterOfferLink: 'வாங்குபவரின் எதிர் விலை / குழு ஒப்புதலைப் பதிவு செய்',
  workQualityCheckTitle: 'வேலை & சகோதரி தரச் சரிபார்ப்பு',
  pendingLabel: 'நிலுவையில்',
  verifiedTierALabel: 'சரிபார்க்கப்பட்டது Tier A',
  verifyWithPriyaBtn: 'சரிபார் (பிரியா)',
  payoutVoicePinTitle: 'கூலி & குரல் PIN',
  safeRecheckTitle: 'பாதுகாப்பான மறுபரிசீலனை & கேள்விகள்',
  safeRecheckBanner: 'கேள்வி கேட்பதால் உங்கள் நம்பிக்கை மதிப்பெண்ணோ எதிர்கால வேலையோ ஒருபோதும் குறையாது',
  noQuestionsYet: 'இந்த ஆர்டருக்கு இதுவரை கேள்விகள் எதுவும் இல்லை.',
  chipStage1A: '150 பருத்தி குர்தாக்கள் @ 220, 3 வாரங்கள்',
  chipStage1B: 'விலை 195 ஆகக் குறைக்கப்பட்டுள்ளது',
  chipStage2A: 'மீனா 13 துணிகளை முடித்தார்',
  chipStage2B: 'பிரியா மீனாவின் 13 துணிகளைச் சரிபார்த்தார்',
  chipStage3A: 'மீனாவின் கூலியைப் பார்',
  chipStage3B: 'PIN 1234 கூலி உறுதி — ஆமாம்',
  chipStage4A: 'ஆஷா 12 அல்ல 14 துணிகள் செய்ததாக மறுபரிசீலனை',
  chipCheckAllPayouts: 'அனைத்து கூலிகளையும் பார்',
  chipCheckActiveQuestions: 'செயலில் உள்ள கேள்விகளைப் பார்',
  selectOrderPlaceholder: 'செயலில் உள்ள ஆர்டரைத் தேர்ந்தெடுக்கவும் — அல்லது கீழே புதியதை அனுப்பவும்',
  waEmptyOrderPrompt: "செயலில் உள்ள ஆர்டர் இல்லை. குரல் அல்லது உரை மூலம் புதிய ஆர்டரை அனுப்பவும் (எ.கா. '150 பருத்தி குர்தாக்கள் @ 220, 3 வாரங்கள்') அல்லது மேல் பட்டியலில் இருந்து தேர்ந்தெடுக்கவும்.",
  waNeedOrderFirst: 'முதலில் 1. புதிய ஆர்டர் பகுதியில் ஆர்டரை உருவாக்கவும் அல்லது தேர்ந்தெடுக்கவும்.',
  dashEmptyOrderTitle: 'செயலில் உள்ள ஆர்டர் தேர்ந்தெடுக்கப்படவில்லை',
  dashEmptyOrderDesc: 'நேரடி செலவுப் பட்டியல், நியாயமான வேலைப் பகிர்வு மற்றும் கூலியைப் பார்க்க மேல் பட்டியலில் இருந்து ஆர்டரைத் தேர்ந்தெடுக்கவும் அல்லது வாட்ஸ்அப் குரல் உதவியை அழைக்கவும்.',
};

const KN: AppStrings = {
  brandName: 'ಸಖಿಸೇತು (SakhiSetu)',
  groupName: 'ಕಾವೇರಿ ಪೆಂಗಳ್ ಸ್ವಸಹಾಯ ಸಂಘ',
  openVoiceHelper: 'ವಾಟ್ಸಾಪ್ ಧ್ವನಿ ಸಹಾಯಕ',
  openGroupPortal: 'ಗುಂಪಿನ ಪುಟ ತೆರೆಯಿರಿ',
  openVoiceChat: 'ಧ್ವನಿ ಚಾಟ್ ತೆರೆಯಿರಿ',
  backToHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
  signOut: 'ಹೊರಬನ್ನಿ',
  adminConsole: 'ಗುಂಪಿನ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
  liveDashboard: 'ಗುಂಪಿನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  openLiveDashboard: 'ಗುಂಪಿನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ',
  liveSynced: 'ನೇರ ಸಂಪರ್ಕ',
  heroBadge: 'ಕಾವೇರಿ ಪೆಂಗಳ್ ಮಹಿಳಾ ಸಂಘ · ಡಿಜಿಟಲ್ ಲೆಕ್ಕ ಮತ್ತು ಧ್ವನಿ ಸೇತುವೆ',
  heroTitle: 'ನಿಮ್ಮದೇ ಧ್ವನಿಯಲ್ಲಿ ನ್ಯಾಯಯುತ ಕೆಲಸ ಮತ್ತು ಪ್ರಾಮಾಣಿಕ ಕೂಲಿ.',
  heroSubtitle:
    'ಸಖಿಸೇತು ನಿಮ್ಮ ಹೊಲಿಗೆ ಸಂಘಕ್ಕೆ ಆರ್ಡರ್ ವೆಚ್ಚ ಪರಿಶೀಲನೆ, ಸಮಾನ ಕೆಲಸದ ಹಂಚಿಕೆ, ಸರದಿ ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ ಮತ್ತು ರಹಸ್ಯ ಧ್ವನಿ PIN ಮೂಲಕ ಸಂಬಳ ದೃಢೀಕರಣವನ್ನು ಒದಗಿಸುತ್ತದೆ.',
  heroPhotoCaption: 'ದಕ್ಷಿಣ ಭಾರತದ ಕಾಸರಗೋಡು ಕೈಮಗ್ಗ ಘಟಕದಲ್ಲಿ ನೂಲು ಸುತ್ತುತ್ತಿರುವ ಮಹಿಳಾ ಕಲಾವಿದೆ',
  heroStat1Label: 'ಕನಿಷ್ಠ ಕೂಲಿ ಮಿತಿ',
  heroStat1Value: '₹60 / ತುಂಡು',
  heroStat2Label: 'ಕೆಲಸದ ಹಂಚಿಕೆ',
  heroStat2Value: '50% ಸಮಾನ + 50% ವಿಶ್ವಾಸಾರ್ಹತೆ',
  heroStat3Label: 'ಧ್ವನಿ ಭಾಷೆಗಳು',
  heroStat3Value: 'EN · தமிழ் · ಕನ್ನಡ · हिन्दी',
  workflowEyebrow: 'ಸಖಿಸೇತು ಏನು ಮಾಡುತ್ತದೆ',
  workflowHeading: 'ಬೆಲೆ ಪರಿಶೀಲನೆಯಿಂದ ಪಾವತಿಯವರೆಗೆ ನಾಲ್ಕು ಸುರಕ್ಷತೆಗಳು',
  workflowIntro:
    'ನಾಯಕಿಯರಿಗಾಗಿ ನೇರ ವೆಬ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮತ್ತು ಸದಸ್ಯರಿಗಾಗಿ ಸರಳ ಧ್ವನಿ ಚಾಟ್ ಸೇರಿ ಪ್ರತಿ ರೂಪಾಯಿಯನ್ನು ಪಾರದರ್ಶಕವಾಗಿ ಲೆಕ್ಕಹಾಕುತ್ತವೆ.',
  card1Tag: 'ಹಂತ 01 · ಬೆಲೆ ರಕ್ಷಣೆ',
  card1Title: 'ನ್ಯಾಯಯುತ ಬೆಲೆ ಪರಿಶೀಲನೆ',
  card1Desc:
    'ಆರ್ಡರ್ ಒಪ್ಪಿಕೊಳ್ಳುವ ಮುನ್ನವೇ ಬಟ್ಟೆ, ಖರ್ಚು ಮತ್ತು 5% ಗುಂಪಿನ ಉಳಿತಾಯವನ್ನು ಲೆಕ್ಕಹಾಕಿ, ಕೂಲಿ ₹60 ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದರೆ ಎಚ್ಚರಿಸಿ ಸುರಕ್ಷಿತ ಬೆಲೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.',
  card2Tag: 'ಹಂತ 02 · ಸಮಾನ ಪಾಲು',
  card2Title: 'ಪ್ರತಿ ಸಹೋದರಿಗೆ ನ್ಯಾಯಯುತ ಕೆಲಸ',
  card2Desc:
    'ಅರ್ಧ ಕೆಲಸವನ್ನು ಎಲ್ಲರಿಗೂ ಸಮಾನವಾಗಿ ಹಂಚಲಾಗುತ್ತದೆ, ಉಳಿದ ಅರ್ಧ ವಿಶ್ವಾಸಾರ್ಹತೆಯ ಆಧಾರದಲ್ಲಿ ಹಂಚಲಾಗುತ್ತದೆ. ರಜೆ ತೆಗೆದುಕೊಂಡರೂ ನಿಮ್ಮ ದಾಖಲೆಗೆ ಹಾನಿಯಾಗುವುದಿಲ್ಲ.',
  card3Tag: 'ಹಂತ 03 · ಫೋನ್ ಗೌಪ್ಯತೆ',
  card3Title: 'ನಿಮ್ಮ ಸಂಬಳ, ನಿಮ್ಮ ರಹಸ್ಯ PIN',
  card3Desc:
    'ಕುಟುಂಬದಲ್ಲಿ ಒಂದೇ ಫೋನ್ ಇದ್ದರೂ, ನಿಮ್ಮ 4-ಅಂಕಿಯ ಧ್ವನಿ PIN ನೀಡಿದ ನಂತರವೇ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ನಿಮ್ಮ ಗಳಿಕೆಯನ್ನು ಕೇಳಬಹುದು.',
  card4Tag: 'ಹಂತ 04 · ಸುರಕ್ಷಿತ ಲೆಕ್ಕ',
  card4Title: 'ಧೈರ್ಯವಾಗಿ ಪ್ರಶ್ನೆ ಮತ್ತು LokOS ರಫ್ತು',
  card4Desc:
    'ಸರದಿ ಗುಣಮಟ್ಟ ಪರೀಕ್ಷಕರು, ಕೆಳದರ್ಜೆಗೆ 2ನೇ ಸಹೋದರಿಯ ಒಪ್ಪಿಗೆ, ಪ್ರಶ್ನೆ ಕೇಳಿದರೆ ಭವಿಷ್ಯದ ಕೆಲಸಕ್ಕೆ ತೊಂದರೆ ಇಲ್ಲದ ನಿಯಮ ಮತ್ತು LokOS ರಫ್ತು ಲಭ್ಯವಿದೆ.',
  portalShowcaseTag: 'ವೆಬ್ ಪೋರ್ಟಲ್ · ಗುಂಪಿನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮತ್ತು ನಿಯಂತ್ರಣ',
  portalShowcaseTitle: 'ಪ್ರತಿ ಆರ್ಡರ್, ತುಂಡುಗಳ ಲೆಕ್ಕ ಮತ್ತು ಪರಿಶೀಲನೆ ಒಂದೇ ಪುಸ್ತಕದಲ್ಲಿ',
  portalShowcaseDesc:
    'ನಾಯಕಿಯರು ಮತ್ತು ಒಕ್ಕೂಟದ ಸಿಬ್ಬಂದಿ ಖರೀದಿದಾರರ ಬೆಲೆ ಪರಿಶೀಲಿಸಲು, ಕೆಲಸದ ಪಾಲು ಅನುಮೋದಿಸಲು, ಗುಣಮಟ್ಟ ದಾಖಲಿಸಲು ಮತ್ತು LokOS ವರದಿಗಳನ್ನು ಪಡೆಯಲು ಗುಂಪಿನ ಪೋರ್ಟಲ್ ಬಳಸುತ್ತಾರೆ.',
  portalPoint1: 'ಕಡಿಮೆ ಬೆಲೆಯ ಆರ್ಡರ್‌ಗಳಿಗೆ ತಕ್ಷಣದ ಎಚ್ಚರಿಕೆ ಮತ್ತು 15% ಲಾಭದ ಸೂಚನೆ',
  portalPoint2: 'ಸರದಿ ಪರೀಕ್ಷಕರ ಪಟ್ಟಿ ಮತ್ತು ದರ್ಜೆ ಇಳಿಕೆಗೆ 2ನೇ ಸದಸ್ಯೆಯ ಕಡ್ಡಾಯ ದೃಢೀಕರಣ',
  portalPoint3: 'ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ LokOS CSV/JSON ರಫ್ತು ಮತ್ತು ಸಂಪೂರ್ಣ ಚಟುವಟಿಕೆ ದಾಖಲೆ',
  portalPhotoCaption: 'ಸಾಂಪ್ರದಾಯಿಕ ಕೈಮಗ್ಗದಲ್ಲಿ ನೂಲು ಮತ್ತು ಬಣ್ಣದ ವಿನ್ಯಾಸ ಪರಿಶೀಲಿಸುತ್ತಿರುವ ನೇಕಾರ ಮಹಿಳೆ',
  voiceShowcaseTag: 'ಧ್ವನಿ ಸಹಾಯಕ · ವಾಟ್ಸಾಪ್ ಮಾದರಿಯ ಬಹುಭಾಷಾ ಚಾಟ್',
  voiceShowcaseTitle: 'ಮಾತನಾಡಿಯೇ ಮುಗಿಸಿದ ಕೆಲಸ ದಾಖಲಿಸಿ, ಸಂಬಳ ಕೇಳಿ',
  voiceShowcaseDesc:
    'ಕಷ್ಟದ ಫಾರ್ಮ್‌ಗಳು ಬೇಡ. ಕನ್ನಡ, ತಮಿಳು, ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ — ಗುಂಪಿನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತಕ್ಷಣ ನವೀಕರಣಗೊಳ್ಳುತ್ತದೆ.',
  voicePoint1: 'ಹೊಸ ಆರ್ಡರ್ ಅಥವಾ ಪೂರ್ಣಗೊಂಡ ತುಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಮಾತಿನಲ್ಲೇ ತಿಳಿಸಿ',
  voicePoint2: 'ನಿಮ್ಮ 4-ಅಂಕಿಯ ಧ್ವನಿ PIN (ಡೆಮೊ: 1234) ಮೂಲಕ ಸಂಬಳವನ್ನು ಕೇಳಿ ದೃಢಪಡಿಸಿ',
  voicePoint3: 'ಲೆಕ್ಕದಲ್ಲಿ ವ್ಯತ್ಯಾಸ ಕಂಡರೆ ಮುಂದಿನ ಕೆಲಸಕ್ಕೆ ತೊಂದರೆಯಿಲ್ಲದೆ ಮರುಪರಿಶೀಲನೆ ಕೇಳಿ',
  voicePhotoCaption: 'ಅಸ್ಸಾಂನ ಸ್ಥಳೀಯ ನೇಯ್ಗೆ ಕೇಂದ್ರದಲ್ಲಿ ಮರದ ಕೈಮಗ್ಗ ನಡೆಸುತ್ತಿರುವ ಮಹಿಳೆ',
  ctaBannerTitle: 'ನೇರ ಗುಂಪಿನ ಪೋರ್ಟಲ್ ನೋಡಿ ಅಥವಾ ಧ್ವನಿ ಚಾಟ್ ಪ್ರಯತ್ನಿಸಿ',
  ctaBannerDesc:
    'ಒಕ್ಕೂಟ ಸಹಾಯಕ, ಗುಂಪಿನ ನಾಯಕಿ ಅಥವಾ ಸದಸ್ಯೆಯಾಗಿ ಲಾಗಿನ್ ಆಗಿ — ಅಥವಾ ವಾಟ್ಸಾಪ್ ಧ್ವನಿ ಸಹಾಯಕವನ್ನು ತೆರೆದು ನೇರ ಬದಲಾವಣೆಯನ್ನು ಗಮನಿಸಿ.',
  loginTitle: 'ಸಖಿಸೇತುಗೆ ಸ್ವಾಗತ',
  loginSubtitle: 'ಗುಂಪಿನ ಆರ್ಡರ್‌ಗಳು, ಕೆಲಸದ ಪಾಲು ಮತ್ತು ಸಂಬಳವನ್ನು ನೋಡಲು ಲಾಗಿನ್ ಆಗಿ',
  quickFillRole: 'ಯಾರು ಲಾಗಿನ್ ಆಗುತ್ತಿದ್ದಾರೆ ಎಂದು ಆರಿಸಿ:',
  roleAdmin: 'ಒಕ್ಕೂಟದ ಸಹಾಯಕರು',
  roleLeader: 'ನಾಯಕಿ: ಸುನೀತಾ ದೇವಿ',
  roleMember: 'ಸದಸ್ಯೆ: ಮೀನಾ',
  emailLabel: 'ಇಮೇಲ್',
  passwordLabel: 'ಪಾಸ್‌ವರ್ಡ್',
  continueBtn: 'ಮುಂದುವರಿಸಿ',
  signingIn: 'ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...',
  adminTitle: 'ಗುಂಪಿನ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ಸದಸ್ಯರು',
  signedInAs: 'ಲಾಗಿನ್ ಆದವರು:',
  groupRulesTitle: 'ನಮ್ಮ ಗುಂಪಿನ ನಿಯಮಗಳು',
  groupRulesSubtitle: 'ಕಾವೇರಿ ಪೆಂಗಳ್ ಗುಂಪಿನ ಸಹೋದರಿಯರು ಒಟ್ಟಾಗಿ ನಿರ್ಧರಿಸಿದ ನಿಯಮಗಳು.',
  resetDemoData: 'ಡೆಮೊ ಮರುಹೊಂದಿಸಿ',
  ruleWorkSharedTitle: 'ಕೆಲಸ ಹಂಚುವ ವಿಧಾನ',
  ruleWorkSharedValue: 'ಅರ್ಧ ಎಲ್ಲರಿಗೂ ಸಮಾನ, ಅರ್ಧ ಹಿಂದಿನ ಕೆಲಸದ ಆಧಾರದ ಮೇಲೆ',
  ruleFreshStartTitle: 'ಹೊಸ ಆರಂಭದ ನಿಯಮ',
  ruleFreshStartValue: 'ಹೊಸಬರು 60% ರಿಂದ ಆರಂಭ; 3 ಉತ್ತಮ ಆರ್ಡರ್‌ಗಳು ಅಂಕವನ್ನು ಮರುಸ್ಥಾಪಿಸುತ್ತವೆ',
  ruleMinWageTitle: 'ಕನಿಷ್ಠ ಕೂಲಿ ಮಿತಿ',
  ruleMinWageValue: '₹60 / ತುಂಡು',
  ruleGroupSavingsTitle: 'ಗುಂಪಿನ ಉಳಿತಾಯ',
  ruleGroupSavingsValue: 'ಆರ್ಡರ್ ಮೌಲ್ಯದ 5%',
  ourGroupMembers: 'ನಮ್ಮ ಗುಂಪಿನ ಸದಸ್ಯರು (12 ಸಹೋದರಿಯರು)',
  colMember: 'ಸಹೋದರಿ',
  colRole: 'ಪಾತ್ರ',
  colSkills: 'ಕೌಶಲ್ಯಗಳು',
  colPhonePrivacy: 'ಫೋನ್ ಗೌಪ್ಯತೆ',
  colAvailability: 'ಲಭ್ಯತೆ',
  sharedFamilyPhone: 'ಕುಟುಂಬದ ಹಂಚಿದ ಫೋನ್ (PIN ರಕ್ಷಿತ)',
  personalPhone: 'ವೈಯಕ್ತಿಕ ಫೋನ್',
  available: 'ಕೆಲಸಕ್ಕೆ ಸಿದ್ಧ',
  unavailableUntouched: 'ರಜೆ (ಕೆಲಸದ ದಾಖಲೆ ಸುರಕ್ಷಿತ)',
  groupActivityLog: 'ಇತ್ತೀಚಿನ ಗುಂಪಿನ ಚಟುವಟಿಕೆ',
  dashboardTitle: 'ಗುಂಪಿನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  workReliability: 'ಕೆಲಸದ ವಿಶ್ವಾಸಾರ್ಹತೆ',
  cutting: 'ಕತ್ತರಿಸುವುದು',
  stitching: 'ಹೊಲಿಗೆ',
  finishing: 'ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ',
  workspaceTitle: 'ಪ್ರಸ್ತುತ ಆರ್ಡರ್',
  activeOrder: 'ಆರ್ಡರ್',
  sec1Title: '1. ಆರ್ಡರ್ ವೆಚ್ಚ ಮತ್ತು ಬೆಲೆ ಪರಿಶೀಲನೆ',
  underpriced: 'ಬೆಲೆ ಕಡಿಮೆ ಇದೆ',
  safePrice: 'ನ್ಯಾಯಯುತ ಬೆಲೆ',
  labourPerPiece: 'ಕೂಲಿ / ತುಂಡು',
  buyerOffer: 'ಖರೀದಿದಾರರ ಬೆಲೆ',
  safeMinPrice: 'ಸುರಕ್ಷಿತ ಕನಿಷ್ಠ ಬೆಲೆ',
  quote15: 'ಸೂಚಿಸಲಾದ ಬೆಲೆ',
  materials: 'ಬಟ್ಟೆ ಮತ್ತು ಸಾಮಗ್ರಿ',
  expensesSavings: 'ಖರ್ಚು ಮತ್ತು ಗುಂಪಿನ ಉಳಿತಾಯ',
  totalWagePool: 'ಸಹೋದರಿಯರ ಒಟ್ಟು ಕೂಲಿ',
  sec2Title: '2. ನ್ಯಾಯಯುತ ಕೆಲಸದ ಹಂಚಿಕೆ (12 ಸಹೋದರಿಯರು)',
  sec2Subtitle: 'ಅರ್ಧ ಸಮಾನವಾಗಿ, ಅರ್ಧ ವಿಶ್ವಾಸಾರ್ಹತೆಯ ಆಧಾರದ ಮೇಲೆ.',
  guaranteedMinPrefix: 'ಪ್ರತಿ ಸಹೋದರಿಗೆ ಕನಿಷ್ಠ',
  piecesUnit: 'ತುಂಡುಗಳು',
  floorProtected: 'ಕನಿಷ್ಠ ಪಾಲು ರಕ್ಷಿತ',
  reliabilityLabel: 'ವಿಶ್ವಾಸಾರ್ಹತೆ',
  groupApprovalPrompt: 'ಗುಂಪಿನ ಒಪ್ಪಿಗೆಯ ಕಾರಣವನ್ನು ಬರೆಯಿರಿ...',
  saveGroupApproval: 'ಗುಂಪಿನ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಉಳಿಸಿ',
  sec3Title: '3. ಗುಣಮಟ್ಟ, ಸಂಬಳ ಮತ್ತು ಪ್ರಶ್ನೆಗಳು',
  calculatePay: 'ಸಂಬಳ ಲೆಕ್ಕಹಾಕಿ',
  exportLokos: 'LokOS ಗೆ ರಫ್ತು ಮಾಡಿ',
  noDeliveriesYet: 'ಈ ಆರ್ಡರ್‌ಗೆ ಇನ್ನೂ ಪೂರ್ಣಗೊಂಡ ಕೆಲಸ ದಾಖಲಾಗಿಲ್ಲ.',
  statusSubmitted: 'ಸಲ್ಲಿಸಲಾಗಿದೆ',
  statusNeedsSecondCheck: '2ನೇ ಸದಸ್ಯರ ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
  statusPaidConfirmed: 'ಸಂಬಳ ದೃಢವಾಗಿದೆ ("ಹೌದು")',
  statusVerified: 'ದೃಢೀಕರಿಸಲಾಗಿದೆ',
  verifyBtn: 'ಗುಣಮಟ್ಟ ಸರಿ (A)',
  secondCheckBtn: '2ನೇ ಪರಿಶೀಲನೆ → B',
  questionsTitle: 'ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಪರಿಶೀಲನೆ',
  questionsSafeNote: 'ಪ್ರಶ್ನೆ ಕೇಳುವುದರಿಂದ ನಿಮ್ಮ ಭವಿಷ್ಯದ ಕೆಲಸ ಎಂದಿಗೂ ಕಡಿಮೆಯಾಗುವುದಿಲ್ಲ.',
  waHelperTitle: 'ವಾಟ್ಸಾಪ್ ಧ್ವನಿ ಸಹಾಯಕ',
  waHelperSubtitle: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ — ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತಕ್ಷಣ ಬದಲಾಗುತ್ತದೆ.',
  waTab1: '1. ಹೊಸ ಆರ್ಡರ್',
  waTab1Desc: 'ನಾಯಕಿ ಆರ್ಡರ್ ವಿವರವನ್ನು ಧ್ವನಿ ಅಥವಾ ಪಠ್ಯದ ಮೂಲಕ ಕಳುಹಿಸುತ್ತಾರೆ.',
  waTab2: '2. ಮುಗಿದ ಕೆಲಸ',
  waTab2Desc: 'ಸದಸ್ಯೆ ತಾನು ಪೂರ್ಣಗೊಳಿಸಿದ ತುಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು ತಿಳಿಸುತ್ತಾರೆ.',
  waTab3: '3. ನನ್ನ ಸಂಬಳ',
  waTab3Desc: '4-ಅಂಕಿಯ ಧ್ವನಿ PIN ಮೂಲಕ ಸಂಬಳವನ್ನು ಕೇಳಿ ದೃಢಪಡಿಸುತ್ತಾರೆ.',
  waTab4: '4. ಪ್ರಶ್ನೆ ಕೇಳಿ',
  waTab4Desc: 'ಭವಿಷ್ಯದ ಕೆಲಸಕ್ಕೆ ತೊಂದರೆಯಾಗದಂತೆ ಲೆಕ್ಕವನ್ನು ಮರುಪರಿಶೀಲಿಸಲು ಕೇಳುತ್ತಾರೆ.',
  waOnline: 'ಆನ್‌ಲೈನ್',
  waE2E: 'ಸಂದೇಶಗಳು ಖಾಸಗಿಯಾಗಿವೆ. ನಿಮ್ಮ ಸಂಬಳವನ್ನು ನೀವು ಮಾತ್ರ ಕೇಳಬಹುದು.',
  waPlaceholder: 'ಮಾತನಾಡಿ ಅಥವಾ ಸಂದೇಶ ಟೈಪ್ ಮಾಡಿ...',
  waListening: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ',
  waStopSend: 'ನಿಲ್ಲಿಸಿ ಕಳುಹಿಸಿ',
  waPlayLabel: 'ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ',
  waPlaying: 'ಕೇಳಿಸುತ್ತಿದೆ...',
  step1Title: '1. ಹೊಸ ಆರ್ಡರ್ & ಬೆಲೆ ಪರಿಶೀಲನೆ',
  step1Sub: 'ಸಾಮಗ್ರಿ ಮತ್ತು ನ್ಯಾಯಯುತ ಕೂಲಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
  step2Title: '2. ಕೆಲಸ ಹಂಚಿಕೆ',
  step2Sub: 'ಪ್ರತಿ ಸಹೋದರಿಗೆ ಕನಿಷ್ಠ ಪಾಲು ಖಚಿತ.',
  step3Title: '3. ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ',
  step3Sub: 'ಪರೀಕ್ಷಕಿ ಪ್ರಿಯಾ ಅವರಿಂದ ಪರಿಶೀಲನೆ.',
  step4Title: '4. ಲೆಕ್ಕ & ಹಣ ಪಾವತಿ',
  step4Sub: 'ರಹಸ್ಯ ಧ್ವನಿ PIN + ಧ್ವನಿ ಒಪ್ಪಿಗೆ ("ಹೌದು").',
  activeStepBadge: 'ಚಾಲನೆಯಲ್ಲಿದೆ',
  fairPriceApprovedBadge: '✓ ನ್ಯಾಯಯುತ ಬೆಲೆ ದೃಢವಾಗಿದೆ',
  colTrackRecord: 'ಕೆಲಸದ ದಾಖಲೆ',
  colAssignedPieces: 'ಹಂಚಿದ ತುಂಡುಗಳು',
  colStatus: 'ಸ್ಥಿತಿ',
  nobodyLeftOutNote: 'ಯಾರನ್ನೂ ಹೊರಗಿಡಲಾಗುವುದಿಲ್ಲ.',
  qualityCheckCol: 'ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ',
  payoutConfirmCol: 'ಪಾವತಿ ಮತ್ತು ದೃಢೀಕರಣ',
  rotatingCheckerLabel: 'ಪರೀಕ್ಷಕಿ',
  checkedLabel: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
  waitingSecondSister: '2ನೇ ಸಹೋದರಿಯ ಪರಿಶೀಲನೆಗೆ ಕಾಯುತ್ತಿದೆ',
  waitingVoicePin: 'ಧ್ವನಿ PIN ಗಾಗಿ ಕಾಯುತ್ತಿದೆ',
  provisionalLabel: 'ತಾತ್ಕಾಲಿಕ',
  confirmedCheck: 'ದೃಢವಾಗಿದೆ ✓',
  disputesCountLabel: 'ಸಕ್ರಿಯ ದೂರುಗಳು',
  orderLabel: 'ಆರ್ಡರ್',
  overheadLabel: 'ನಿರ್ವಹಣೆ / ತುಂಡು',
  groupReserveLabel: 'ಗುಂಪು ಮೀಸಲು (5%)',
  netLabourLabel: 'ನಿವ್ವಳ ಕೂಲಿ / ತುಂಡು',
  minFloorLabel: 'ಕನಿಷ್ಠ ಮಿತಿ',
  pcsUnit: 'ತುಂಡು',
  perPieceUnit: '/ ತುಂಡು',
  costSheetTitle: 'ವೆಚ್ಚದ ಪಟ್ಟಿ',
  leaderOperatorLabel: 'ನಾಯಕಿ: ಸುನೀತಾ ದೇವಿ',
  waStage1Placeholder: 'ಉದಾ. "150 ಹತ್ತಿ ಕುರ್ತಾಗಳು @ 200" ಅಥವಾ "ಬೆಲೆ 150 ಕ್ಕೆ ಇಳಿಸಲಾಗಿದೆ"',
  waStage2Placeholder: 'ಉದಾ. "ಮೀನಾ 14 ತುಂಡುಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದಾರೆ" ಅಥವಾ "ಪ್ರಿಯಾ ಪರಿಶೀಲಿಸಿದ್ದಾರೆ"',
  waStage3Placeholder: 'ಉದಾ. "ಮೀನಾ ಎಷ್ಟು ಗಳಿಸಿದರು?" ಅಥವಾ "ಹೌದು, ದೃಢಪಡಿಸಿ"',
  waStage4Placeholder: 'ಉದಾ. "ಆಶಾ ಲೆಕ್ಕ ತಪ್ಪಾಗಿದೆ ಎಂದು ದೂರು ನೀಡಿದ್ದಾರೆ!"',
  allSistersFilter: 'ಎಲ್ಲಾ ಸಹೋದರಿಯರು',
  onLeaveFilter: 'ರಜೆಯಲ್ಲಿದ್ದಾರೆ',
  sharedPhoneFilter: 'ಹಂಚಿದ ಫೋನ್',
  workShareSplitDesc: 'ಪ್ರತಿ ಆರ್ಡರ್‌ನ ಅರ್ಧಭಾಗವನ್ನು ಲಭ್ಯವಿರುವ ಸಹೋದರಿಯರಿಗೆ ಸಮಾನವಾಗಿ ಮತ್ತು ಅರ್ಧವನ್ನು ವಿಶ್ವಾಸಾರ್ಹತೆಯ ಆಧಾರದ ಮೇಲೆ ಹಂಚಲಾಗುತ್ತದೆ.',
  qualityPayoutDesc: 'ಸರದಿ ಪರೀಕ್ಷಕರೊಂದಿಗೆ ತುಂಡುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ನಂತರ ಪ್ರತಿ ಸಹೋದರಿಯ ಸಂಬಳವನ್ನು ದೃಢೀಕರಿಸಿ.',
  savedForNextOrder: 'ಮುಂದಿನ ಆರ್ಡರ್‌ಗೆ ಉಳಿಸಲಾಗಿದೆ',
  rotationCreditLabel: 'ಸರದಿ ಕ್ರೆಡಿಟ್ +1',
  belowFloorLabel: 'ಮಿತಿಗಿಂತ ಕಡಿಮೆ',
  equalLabel: 'ಸಮಾನ',
  trustLabel: 'ನಂಬಿಕೆ',
  unlockPayoutBtn: 'ಸಂಬಳ ತೆರೆಯಿರಿ',
  confirmPayoutBtn: 'ಸಂಬಳ ದೃಢೀಕರಿಸಿ',
  payoutConfirmedBadge: 'ಸಂಬಳ ದೃಢವಾಗಿದೆ ✓',
  yesConfirmBtn: 'ಹೌದು, ದೃಢೀಕರಿಸಿ',
  approvedAllocatedNote: '✓ ಅನುಮೋದಿಸಲಾಗಿದೆ ಮತ್ತು 12 ಸದಸ್ಯರಿಗೆ ಹಂಚಲಾಗಿದೆ',
  underpricedWarningTitle: 'ಕಡಿಮೆ ಬೆಲೆ — ಕನಿಷ್ಠ ಕೇಳಿ:',
  updateOfferToBtn: '✎ ಬೆಲೆಯನ್ನು ನವೀಕರಿಸಿ:',
  confirmAnywayBtn: '✓ ಪರವಾಗಿಲ್ಲ, ದೃಢೀಕರಿಸಿ',
  pointsEarnedLabel: 'ಗಳಿಸಿದ ಅಂಕಗಳು:',
  rateLabel: 'ದರ:',
  totalLabel: 'ಒಟ್ಟು:',
  enterPinLabel: '4-ಅಂಕಿಯ ಧ್ವನಿ PIN ನಮೂದಿಸಿ (1234)',
  costShortfallLabel: 'ವೆಚ್ಚದ ಕೊರತೆ',
  totalWagesForSisters: 'ಸಹೋದರಿಯರಿಗೆ ಒಟ್ಟು ಕೂಲಿ',
  recordCounterOfferLink: 'ಖರೀದಿದಾರರ ಪ್ರತಿದರ / ಗುಂಪು ಅನುಮೋದನೆ ದಾಖಲಿಸಿ',
  workQualityCheckTitle: 'ಕೆಲಸ ಮತ್ತು ಸಹೋದರಿ ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ',
  pendingLabel: 'ಬಾಕಿ ಇದೆ',
  verifiedTierALabel: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ Tier A',
  verifyWithPriyaBtn: 'ಪರಿಶೀಲಿಸಿ (ಪ್ರಿಯಾ)',
  payoutVoicePinTitle: 'ಸಂಬಳ ಮತ್ತು ಧ್ವನಿ PIN',
  safeRecheckTitle: 'ಸುರಕ್ಷಿತ ಮರು-ಪರಿಶೀಲನೆ ಮತ್ತು ಪ್ರಶ್ನೆಗಳು',
  safeRecheckBanner: 'ಪ್ರಶ್ನೆ ಕೇಳುವುದರಿಂದ ನಿಮ್ಮ ನಂಬಿಕೆ ಅಂಕ ಅಥವಾ ಮುಂದಿನ ಕೆಲಸ ಎಂದಿಗೂ ಕಡಿಮೆಯಾಗುವುದಿಲ್ಲ',
  noQuestionsYet: 'ಈ ಆರ್ಡರ್‌ಗೆ ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳಿಲ್ಲ.',
  chipStage1A: '150 ಹತ್ತಿ ಕುರ್ತಾಗಳು @ 220, 3 ವಾರಗಳು',
  chipStage1B: 'ಬೆಲೆ 195 ಕ್ಕೆ ಇಳಿಸಲಾಗಿದೆ',
  chipStage2A: 'ಮೀನಾ 13 ತುಂಡುಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದಾರೆ',
  chipStage2B: 'ಪ್ರಿಯಾ ಮೀನಾ ಅವರ 13 ತುಂಡುಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ್ದಾರೆ',
  chipStage3A: 'ಮೀನಾ ಅವರ ಸಂಬಳ ನೋಡಿ',
  chipStage3B: 'PIN 1234 ಸಂಬಳ ದೃಢೀಕರಣ — ಹೌದು',
  chipStage4A: 'ಆಶಾ 12 ಅಲ್ಲ 14 ತುಂಡುಗಳು ಎಂದು ಮರು-ಪರಿಶೀಲನೆ',
  chipCheckAllPayouts: 'ಎಲ್ಲಾ ಸಂಬಳಗಳನ್ನು ನೋಡಿ',
  chipCheckActiveQuestions: 'ಸಕ್ರಿಯ ಪ್ರಶ್ನೆಗಳನ್ನು ನೋಡಿ',
  selectOrderPlaceholder: 'ಸಕ್ರಿಯ ಆರ್ಡರ್ ಆಯ್ಕೆಮಾಡಿ — ಅಥವಾ ಕೆಳಗೆ ಹೊಸದನ್ನು ಕಳುಹಿಸಿ',
  waEmptyOrderPrompt: "ಯಾವುದೇ ಆರ್ಡರ್ ಆಯ್ಕೆಯಾಗಿಲ್ಲ. ಧ್ವನಿ ಅಥವಾ ಪಠ್ಯದ ಮೂಲಕ ಹೊಸ ಆರ್ಡರ್ ಕಳುಹಿಸಿ (ಉದಾ. '150 ಹತ್ತಿ ಕುರ್ತಾಗಳು @ 220, 3 ವಾರಗಳು') ಅಥವಾ ಮೇಲಿನ ಪಟ್ಟಿಯಿಂದ ಆಯ್ಕೆಮಾಡಿ.",
  waNeedOrderFirst: 'ಮೊದಲು 1. ಹೊಸ ಆರ್ಡರ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ರಚಿಸಿ ಅಥವಾ ಆಯ್ಕೆಮಾಡಿ.',
  dashEmptyOrderTitle: 'ಯಾವುದೇ ಸಕ್ರಿಯ ಆರ್ಡರ್ ಆಯ್ಕೆಯಾಗಿಲ್ಲ',
  dashEmptyOrderDesc: 'ನೇರ ವೆಚ್ಚದ ಪಟ್ಟಿ, ನ್ಯಾಯಯುತ ಕೆಲಸದ ಹಂಚಿಕೆ ಮತ್ತು ಸಂಬಳವನ್ನು ನೋಡಲು ಮೇಲಿನ ಪಟ್ಟಿಯಿಂದ ಆರ್ಡರ್ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಧ್ವನಿ ಸಹಾಯಕವನ್ನು ತೆರೆಯಿರಿ.',
};

const HI: AppStrings = {
  brandName: 'सखीसेतु (SakhiSetu)',
  groupName: 'कावेरी पेंगल स्वयं सहायता समूह',
  openVoiceHelper: 'व्हाट्सएप आवाज़ सहायक',
  openGroupPortal: 'समूह पोर्टल खोलें',
  openVoiceChat: 'आवाज़ चैट खोलें',
  backToHome: 'मुख्य पृष्ठ पर जाएं',
  signOut: 'लॉग आउट',
  adminConsole: 'समूह सेटिंग्स',
  liveDashboard: 'समूह डैशबोर्ड',
  openLiveDashboard: 'समूह डैशबोर्ड खोलें',
  liveSynced: 'लाइव जुड़ा हुआ',
  heroBadge: 'कावेरी पेंगल महिला समूह · डिजिटल बहीखाता और आवाज़ सेतु',
  heroTitle: 'आपकी अपनी आवाज़ में सही काम और ईमानदार कमाई।',
  heroSubtitle:
    'सखीसेतु आपके सिलाई समूह को सही ऑर्डर कीमत जांचने, काम बराबर बांटने, बारी-बारी से गुणवत्ता जांच करने और गुप्त वॉइस PIN से कमाई पक्की करने में मदद करता है।',
  heroPhotoCaption: 'दक्षिण भारत की कासरगोड हथकरघा इकाई में सूत कातती महिला कारीगर',
  heroStat1Label: 'न्यूनतम मजदूरी सीमा',
  heroStat1Value: '₹60 / पीस',
  heroStat2Label: 'काम का बंटवारा',
  heroStat2Value: '50% बराबर + 50% भरोसा',
  heroStat3Label: 'आवाज़ की भाषाएँ',
  heroStat3Value: 'EN · தமிழ் · ಕನ್ನಡ · हिन्दी',
  workflowEyebrow: 'सखीसेतु क्या करता है',
  workflowHeading: 'ऑर्डर के भाव से लेकर भुगतान तक चार मजबूत सुरक्षा नियम',
  workflowIntro:
    'समूह प्रमुखों के लिए लाइव वेब डैशबोर्ड और बहनों के लिए आसान आवाज़ चैट मिलकर हर रुपये का हिसाब साफ और पारदर्शी रखते हैं।',
  card1Tag: 'चरण 01 · कीमत सुरक्षा',
  card1Title: 'सही कीमत की जांच',
  card1Desc:
    'ऑर्डर स्वीकार करने से पहले कपड़ा, खर्च और 5% समूह बचत जोड़कर देखता है—यदि मजदूरी ₹60 प्रति पीस से कम पड़े तो चेतावनी देकर सुरक्षित भाव सुझाता है।',
  card2Tag: 'चरण 02 · बराबर हिस्सा',
  card2Title: 'हर बहन को बराबर मौका',
  card2Desc:
    'आधा काम सभी उपलब्ध बहनों में बराबर बंटता है और आधा पुराने काम के भरोसे पर। नए सदस्यों की शुरुआत 60% से सुरक्षित रहती है और छुट्टी से रिकॉर्ड नहीं घटता।',
  card3Tag: 'चरण 03 · साझा फोन सुरक्षा',
  card3Title: 'आपकी कमाई, आपका गुप्त पिन',
  card3Desc:
    'परिवार में एक ही फोन होने पर भी आपका 4-अंकीय वॉइस पिन डालने या बोलने के बाद ही आपकी भाषा में कमाई सुनाई देती है।',
  card4Tag: 'चरण 04 · सुरक्षित जांच और निर्यात',
  card4Title: 'बेझिझक सवाल और LokOS रिपोर्ट',
  card4Desc:
    'बारी-बारी से साथी जांच करती हैं, ग्रेड कम होने पर दूसरी बहन की पुष्टि जरूरी है, सवाल पूछने पर काम नहीं कटता और हिसाब सीधे LokOS में निर्यात होता है।',
  portalShowcaseTag: 'वेब पोर्टल · समूह डैशबोर्ड और फेडरेशन कंसोल',
  portalShowcaseTitle: 'हर ऑर्डर, पीस गिनती और साथी जांच एक साफ बहीखाते में',
  portalShowcaseDesc:
    'समूह प्रमुख और फेडरेशन सहायक खरीदार का भाव जांचने, बहनों के बीच काम का हिस्सा देखने, गुणवत्ता ग्रेड दर्ज करने और LokOS के लिए CSV/JSON रिपोर्ट निकालने के लिए पोर्टल का उपयोग करते हैं।',
  portalPoint1: 'कम भाव वाले ऑर्डर पर तुरंत चेतावनी और 15% बचत के साथ नया भाव सुझाव',
  portalPoint2: 'बारी-बारी से चेकर सूची और टियर C या अस्वीकृति पर दूसरी बहन की पक्की मंजूरी',
  portalPoint3: 'एक क्लिक में LokOS रिपोर्ट डाउनलोड और समूह गतिविधियों का पूरा रिकॉर्ड',
  portalPhotoCaption: 'पारंपरिक हथकरघे पर धागे और रंग की बनावट जांचती भारतीय महिला बुनकर',
  voiceShowcaseTag: 'आवाज़ सहायक · व्हाट्सएप जैसा बहुभाषी चैट',
  voiceShowcaseTitle: 'बोलकर पूरा काम दर्ज करें या अपनी कमाई सुनें',
  voiceShowcaseDesc:
    'जटिल फॉर्म भरने की जरूरत नहीं। हिन्दी, तमिल, कन्नड़ या अंग्रेज़ी में बोलें या लिखें — हर बदलाव तुरंत समूह डैशबोर्ड पर दिखता है।',
  voicePoint1: 'बातचीत के ज़रिए नया ऑर्डर दर्ज करें या पूरे किए गए पीस बताएं',
  voicePoint2: 'अपना 4-अंकीय वॉइस पिन (डेमो: 1234) बताकर अपनी सटीक कमाई सुनें और पक्का करें',
  voicePoint3: 'गिनती या भुगतान में गड़बड़ी लगे तो बिना किसी नुकसान के जांच की मांग करें',
  voicePhotoCaption: 'असम की स्थानीय बुनाई इकाई में पारंपरिक लकड़ी के करघे पर काम करती कारीगर',
  ctaBannerTitle: 'लाइव समूह पोर्टल देखें या आवाज़ चैट आज़माएं',
  ctaBannerDesc:
    'फेडरेशन सहायक, प्रमुख या सदस्य के रूप में साइन इन करें — या व्हाट्सएप आवाज़ सहायक खोलकर लाइव अपडेट होते हुए देखें।',
  loginTitle: 'सखीसेतु में आपका स्वागत है',
  loginSubtitle: 'समूह के ऑर्डर, काम का हिस्सा और कमाई देखने के लिए साइन इन करें',
  quickFillRole: 'चुनें कि कौन साइन इन कर रहा है:',
  roleAdmin: 'फेडरेशन सहायक',
  roleLeader: 'प्रमुख: सुनीता देवी',
  roleMember: 'सदस्य: मीना',
  emailLabel: 'ईमेल',
  passwordLabel: 'पासवर्ड',
  continueBtn: 'आगे बढ़ें',
  signingIn: 'साइन इन हो रहा है...',
  adminTitle: 'समूह सेटिंग्स और सदस्य',
  signedInAs: 'साइन इन:',
  groupRulesTitle: 'हमारे समूह के नियम',
  groupRulesSubtitle: 'कावेरी पेंगल समूह की बहनों द्वारा मिलकर तय किए गए नियम।',
  resetDemoData: 'डेमो रीसेट करें',
  ruleWorkSharedTitle: 'काम बांटने का तरीका',
  ruleWorkSharedValue: 'आधा सबके लिए बराबर, आधा पिछले काम के आधार पर',
  ruleFreshStartTitle: 'नई शुरुआत का नियम',
  ruleFreshStartValue: 'नए सदस्य 60% से शुरू करते हैं; 3 अच्छे ऑर्डर से स्कोर फिर सुधरता है',
  ruleMinWageTitle: 'न्यूनतम मजदूरी सीमा',
  ruleMinWageValue: '₹60 / पीस',
  ruleGroupSavingsTitle: 'समूह बचत',
  ruleGroupSavingsValue: 'ऑर्डर मूल्य का 5%',
  ourGroupMembers: 'हमारे समूह की सदस्य (12 बहनें)',
  colMember: 'बहन',
  colRole: 'भूमिका',
  colSkills: 'हुनर',
  colPhonePrivacy: 'फोन सुरक्षा',
  colAvailability: 'उपलब्धता',
  sharedFamilyPhone: 'परिवार का साझा फोन (PIN सुरक्षित)',
  personalPhone: 'निजी फोन',
  available: 'काम के लिए तैयार',
  unavailableUntouched: 'छुट्टी पर (काम का रिकॉर्ड सुरक्षित)',
  groupActivityLog: 'हाल की समूह गतिविधियां',
  dashboardTitle: 'समूह डैशबोर्ड',
  workReliability: 'काम की विश्वसनीयता',
  cutting: 'कटिंग',
  stitching: 'सिलाई',
  finishing: 'फिनिशिंग',
  workspaceTitle: 'चालू ऑर्डर',
  activeOrder: 'ऑर्डर',
  sec1Title: '1. ऑर्डर खर्च और कीमत जांच',
  underpriced: 'कीमत कम है',
  safePrice: 'सही कीमत',
  labourPerPiece: 'मजदूरी / पीस',
  buyerOffer: 'खरीदार का भाव',
  safeMinPrice: 'सुरक्षित न्यूनतम भाव',
  quote15: 'सुझाया गया भाव',
  materials: 'कपड़ा और सामग्री',
  expensesSavings: 'खर्च और समूह बचत',
  totalWagePool: 'बहनों की कुल मजदूरी',
  sec2Title: '2. काम का सही बंटवारा (12 बहनें)',
  sec2Subtitle: 'आधा बराबर, आधा भरोसेमंद काम के आधार पर।',
  guaranteedMinPrefix: 'हर उपलब्ध बहन को कम से कम',
  piecesUnit: 'पीस',
  floorProtected: 'न्यूनतम हिस्सा सुरक्षित',
  reliabilityLabel: 'विश्वसनीयता',
  groupApprovalPrompt: 'समूह की मंजूरी का कारण लिखें...',
  saveGroupApproval: 'समूह मंजूरी से सेव करें',
  sec3Title: '3. गुणवत्ता जांच, कमाई और सवाल',
  calculatePay: 'कमाई जोड़ें',
  exportLokos: 'LokOS में भेजें',
  noDeliveriesYet: 'इस ऑर्डर के लिए अभी कोई पूरा काम दर्ज नहीं हुआ है।',
  statusSubmitted: 'जमा किया गया',
  statusNeedsSecondCheck: 'दूसरे सदस्य की जांच बाकी',
  statusPaidConfirmed: 'भुगतान पक्का ("हाँ")',
  statusVerified: 'जांच पूरी',
  verifyBtn: 'अच्छा (A) पास करें',
  secondCheckBtn: 'दूसरी जांच → B',
  questionsTitle: 'सवाल और जांच',
  questionsSafeNote: 'सवाल पूछने से आपका भविष्य का काम कभी कम नहीं होता।',
  waHelperTitle: 'व्हाट्सएप आवाज़ सहायक',
  waHelperSubtitle: 'अपना संदेश बोलें या लिखें — समूह डैशबोर्ड तुरंत अपडेट होगा।',
  waTab1: '1. नया ऑर्डर',
  waTab1Desc: 'प्रमुख बोलकर या लिखकर ऑर्डर की जानकारी भेजती हैं।',
  waTab2: '2. पूरा काम',
  waTab2Desc: 'सदस्य बताती हैं कि उन्होंने कितने पीस पूरे किए।',
  waTab3: '3. मेरी कमाई',
  waTab3Desc: '4-अंकीय वॉइस पिन से अपनी कमाई सुनकर पक्का करती हैं।',
  waTab4: '4. सवाल पूछें',
  waTab4Desc: 'बिना किसी नुकसान के गिनती या ग्रेड की दोबारा जांच करवाएं।',
  waOnline: 'ऑनलाइन',
  waE2E: 'संदेश निजी हैं। आपकी कमाई सिर्फ आप ही सुन सकती हैं।',
  waPlaceholder: 'बोलें या संदेश लिखें...',
  waListening: 'सुन रहा है',
  waStopSend: 'रोकें और भेजें',
  waPlayLabel: 'हिन्दी में सुनें',
  waPlaying: 'बोल रहा है...',
  step1Title: '1. ऑर्डर और सही कीमत जांच',
  step1Sub: 'कपड़े और सही मजदूरी की जांच करता है।',
  step2Title: '2. काम का सही बंटवारा',
  step2Sub: 'हर बहन को न्यूनतम हिस्सा पक्का मिलता है।',
  step3Title: '3. गुणवत्ता और गिनती',
  step3Sub: 'चेकर प्रिया द्वारा जांच की जाती है।',
  step4Title: '4. पुष्टि और भुगतान',
  step4Sub: 'गुप्त वॉइस पिन + आवाज़ से पुष्टि ("हाँ")।',
  activeStepBadge: 'चालू',
  fairPriceApprovedBadge: '✓ सही कीमत मंजूर',
  colTrackRecord: 'काम का रिकॉर्ड',
  colAssignedPieces: 'दिए गए पीस',
  colStatus: 'स्थिति',
  nobodyLeftOutNote: 'कोई भी बहन पीछे नहीं छूटती।',
  qualityCheckCol: 'गुणवत्ता जांच',
  payoutConfirmCol: 'भुगतान और पुष्टि',
  rotatingCheckerLabel: 'चेकर',
  checkedLabel: 'जांच पूरी',
  waitingSecondSister: 'दूसरी बहन की जांच बाकी',
  waitingVoicePin: 'वॉइस पिन का इंतजार',
  provisionalLabel: 'अस्थायी',
  confirmedCheck: 'पक्का ✓',
  disputesCountLabel: 'सक्रिय विवाद',
  orderLabel: 'ऑर्डर',
  overheadLabel: 'ओवरहेड / पीस',
  groupReserveLabel: 'समूह बचत (5%)',
  netLabourLabel: 'शुद्ध मजदूरी / पीस',
  minFloorLabel: 'न्यूनतम सीमा',
  pcsUnit: 'पीस',
  perPieceUnit: '/ पीस',
  costSheetTitle: 'लागत पत्र',
  leaderOperatorLabel: 'नेता: सुनीता देवी',
  waStage1Placeholder: 'जैसे "150 कॉटन कुर्ते @ 200" या "कीमत 150 कर दी गई है"',
  waStage2Placeholder: 'जैसे "मीना ने 14 पीस पूरे किए" या "प्रिया ने 14 पीस सत्यापित किए"',
  waStage3Placeholder: 'जैसे "मीना ने कितना कमाया?" या "हाँ, पक्का करें"',
  waStage4Placeholder: 'जैसे "आशा की गिनती में विवाद है!"',
  allSistersFilter: 'सभी बहनें',
  onLeaveFilter: 'छुट्टी पर',
  sharedPhoneFilter: 'साझा फ़ोन',
  workShareSplitDesc: 'हर ऑर्डर का आधा काम सभी उपलब्ध बहनों में बराबर और आधा भरोसे के आधार पर बांटा जाता है।',
  qualityPayoutDesc: 'बारी-बारी से चेकर के साथ पीस की जांच करें, फिर हर बहन का भुगतान पक्का करें।',
  savedForNextOrder: 'अगले ऑर्डर के लिए सुरक्षित',
  rotationCreditLabel: 'रोटेशन क्रेडिट +1',
  belowFloorLabel: 'सीमा से कम',
  equalLabel: 'बराबर',
  trustLabel: 'भरोसा',
  unlockPayoutBtn: 'कमाई खोलें',
  confirmPayoutBtn: 'भुगतान पक्का करें',
  payoutConfirmedBadge: 'भुगतान पक्का ✓',
  yesConfirmBtn: 'हाँ, पक्का करें',
  approvedAllocatedNote: '✓ मंजूर और 12 बहनों में बांटा गया',
  underpricedWarningTitle: 'कम कीमत — कम से कम मांगें:',
  updateOfferToBtn: '✎ कीमत अपडेट करें:',
  confirmAnywayBtn: '✓ फिर भी मंजूर करें',
  pointsEarnedLabel: 'अर्जित अंक:',
  rateLabel: 'दर:',
  totalLabel: 'कुल:',
  enterPinLabel: '4-अंकीय वॉइस पिन दर्ज करें (1234)',
  costShortfallLabel: 'लागत की कमी',
  totalWagesForSisters: 'बहनों के लिए कुल मजदूरी',
  recordCounterOfferLink: 'खरीदार का नया प्रस्ताव / समूह मंजूरी दर्ज करें',
  workQualityCheckTitle: 'काम और सहकर्मी गुणवत्ता जांच',
  pendingLabel: 'बाकी',
  verifiedTierALabel: 'सत्यापित Tier A',
  verifyWithPriyaBtn: 'सत्यापित करें (प्रिया)',
  payoutVoicePinTitle: 'कमाई और वॉइस पिन',
  safeRecheckTitle: 'सुरक्षित दोबारा जांच और सवाल',
  safeRecheckBanner: 'सवाल पूछने से आपका भरोसा स्कोर या आगे का काम कभी कम नहीं होता',
  noQuestionsYet: 'इस ऑर्डर के लिए अभी कोई सवाल दर्ज नहीं है।',
  chipStage1A: '150 कॉटन कुर्ते @ 220, 3 सप्ताह',
  chipStage1B: 'कीमत 195 कर दी गई है',
  chipStage2A: 'मीना ने 13 पीस पूरे किए',
  chipStage2B: 'प्रिया ने मीना के 13 पीस सत्यापित किए',
  chipStage3A: 'मीना की कमाई देखें',
  chipStage3B: 'पिन 1234 से भुगतान पक्का — हाँ',
  chipStage4A: 'आशा के 12 नहीं 14 पीस हैं — दोबारा जांच',
  chipCheckAllPayouts: 'सभी भुगतान देखें',
  chipCheckActiveQuestions: 'सक्रिय सवाल देखें',
  selectOrderPlaceholder: 'कोई सक्रिय ऑर्डर चुनें — या नीचे नया भेजें',
  waEmptyOrderPrompt: "कोई सक्रिय ऑर्डर नहीं चुना गया है। आवाज़ या संदेश से नया ऑर्डर भेजें (जैसे '150 कॉटन कुर्ते @ 220, 3 सप्ताह') या ऊपर मेनू से कोई ऑर्डर चुनें।",
  waNeedOrderFirst: 'पहले 1. नया ऑर्डर में ऑर्डर बनाएं या चुनें।',
  dashEmptyOrderTitle: 'कोई सक्रिय ऑर्डर नहीं चुना गया है',
  dashEmptyOrderDesc: 'लाइव लागत, काम का सही बंटवारा और भुगतान देखने के लिए ऊपर मेनू से कोई ऑर्डर चुनें या व्हाट्सएप आवाज़ सहायक खोलें।',
};

export const TRANSLATIONS: Record<LangCode, AppStrings> = {
  'en-IN': EN,
  'ta-IN': TA,
  'kn-IN': KN,
  'hi-IN': HI,
};

const PRODUCT_MAP: Array<{ keys: string[]; en: string; ta: string; kn: string; hi: string }> = [
  { keys: ['kurta', 'kurtas', 'cotton kurta', 'cotton kurtas'], en: 'Cotton Kurtas', ta: 'பருத்தி குர்தாக்கள்', kn: 'ಹತ್ತಿ ಕುರ್ತಾಗಳು', hi: 'कॉटन कुर्ते' },
  { keys: ['jute bag', 'jute bags', 'bag', 'bags'], en: 'Jute Bags', ta: 'சணல் பைகள்', kn: 'ಜೂಟ್ ಬ್ಯಾಗ್‌ಗಳು', hi: 'जूट बैग' },
  { keys: ['silk saree', 'silk sarees', 'saree', 'sarees'], en: 'Silk Sarees', ta: 'பட்டு சேலைகள்', kn: 'ರೇಷ್ಮೆ ಸೀರೆಗಳು', hi: 'सिल्क साड़ियाँ' },
  { keys: ['shirt', 'shirts', 'cotton shirt', 'cotton shirts'], en: 'Cotton Shirts', ta: 'பருத்தி சட்டைகள்', kn: 'ಹತ್ತಿ ಶರ್ಟ್‌ಗಳು', hi: 'कॉटन शर्ट' },
  { keys: ['pickle', 'pickles'], en: 'Pickles', ta: 'ஊறுகாய்', kn: 'ಉಪ್ಪಿನಕಾಯಿ', hi: 'अचार' },
  { keys: ['basket', 'baskets', 'bamboo basket', 'bamboo baskets'], en: 'Bamboo Baskets', ta: 'மூங்கில் கூடைகள்', kn: 'ಬಿದಿರಿನ ಬುಟ್ಟಿಗಳು', hi: 'बांस की टोकरियाँ' },
  { keys: ['papad', 'papads'], en: 'Papad', ta: 'அப்பளம்', kn: 'ಹಪ್ಪಳ', hi: 'पापड़' },
  { keys: ['blouse', 'blouses'], en: 'Blouses', ta: 'ரவிக்கைகள்', kn: 'ರವಿಕೆಗಳು', hi: 'ब्लाउज' },
  { keys: ['spice mix', 'masala'], en: 'Spice Mix', ta: 'மசாலா பொடி', kn: 'ಮಸಾಲೆ ಪುಡಿ', hi: 'मसाला पैक' },
  { keys: ['garment pieces', 'garments'], en: 'Garment Pieces', ta: 'ஆடைத் துணிகள்', kn: 'ಉಡುಪು ತುಂಡುಗಳು', hi: 'कपड़े के पीस' },
];

export function translateProduct(product: string, lang: string): string {
  if (!product) return product;
  const low = product.trim().toLowerCase();
  const key = lang.startsWith('ta') ? 'ta' : lang.startsWith('kn') ? 'kn' : lang.startsWith('hi') ? 'hi' : 'en';
  for (const entry of PRODUCT_MAP) {
    if (entry.en.toLowerCase() === low || entry.keys.some((k) => low.includes(k))) {
      return entry[key];
    }
  }
  return product;
}

export function getStrings(lang: string): AppStrings {
  if (lang.startsWith('ta')) return TA;
  if (lang.startsWith('kn')) return KN;
  if (lang.startsWith('hi')) return HI;
  return EN;
}
