export const OFFICIAL_URLS = {
  chatgpt: 'https://chatgpt.com/',
  guidelines:
    'https://help.openai.com/en/articles/10492689-chatgpt-plus-promotions-and-referrals',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'What You Get', href: '#what-you-get' },
  { label: 'Safety', href: '#important-info' },
  { label: 'FAQ', href: '#faq' },
];

export const STEPS = [
  {
    id: 'step-01',
    number: '01',
    label: 'STEP 01',
    shortTag: 'Create an Email',
    title: 'Create a New Email',
    description:
      'If the promotion requires a new account, prepare a valid email address that you control. Use your genuine details.',
    iconName: 'Mail',
    accent: 'from-violet-500 to-purple-500',
    glow: 'rgba(139, 92, 246, 0.35)',
  },
  {
    id: 'step-02',
    number: '02',
    label: 'STEP 02',
    shortTag: 'Create Your Account',
    title: 'Create Your ChatGPT Account',
    description:
      'Visit the official ChatGPT website and sign up using your email address. Verify your account if requested.',
    iconName: 'UserPlus',
    accent: 'from-blue-500 to-indigo-500',
    glow: 'rgba(59, 130, 246, 0.35)',
  },
  {
    id: 'step-03',
    number: '03',
    shortTag: 'Check & Claim the Offer',
    title: 'Check Available Offers',
    description:
      'Open your ChatGPT subscription or upgrade page. If you are eligible, check whether a promotional offer is available. Follow the official claiming instructions.',
    iconName: 'Gift',
    accent: 'from-cyan-500 to-blue-500',
    glow: 'rgba(6, 182, 212, 0.35)',
  },
  {
    id: 'step-04',
    number: '04',
    shortTag: 'Enjoy ChatGPT Plus',
    title: 'Start Using ChatGPT Plus',
    description:
      'If your promotional offer is successfully activated, enjoy the included Plus features for the duration displayed in your account.',
    iconName: 'Sparkles',
    accent: 'from-emerald-400 to-cyan-500',
    glow: 'rgba(34, 211, 238, 0.35)',
  },
];

export const PLUS_FEATURES = [
  {
    title: 'Advanced AI capabilities',
    description:
      'Access flagship models engineered for deeper comprehension, nuanced writing, and multimodal workflows.',
    iconName: 'Cpu',
    badge: 'Flagship Models',
    gradient: 'from-violet-500/20 via-purple-500/10 to-transparent',
    iconColor: 'text-violet-300',
  },
  {
    title: 'Higher usage limits',
    description:
      'Enjoy expanded message quotas and priority capacity during busy hours compared to standard free tiers.',
    iconName: 'Gauge',
    badge: 'Expanded Quota',
    gradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
    iconColor: 'text-blue-300',
  },
  {
    title: 'Image generation',
    description:
      'Create, iterate, and refine high-resolution visuals directly inside your conversations with natural prompts.',
    iconName: 'Image',
    badge: 'Creative Studio',
    gradient: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    iconColor: 'text-cyan-300',
  },
  {
    title: 'File uploads and analysis',
    description:
      'Upload PDFs, spreadsheets, code files, and datasets to summarize findings, extract insights, and chart trends.',
    iconName: 'FileSpreadsheet',
    badge: 'Data & Docs',
    gradient: 'from-indigo-500/20 via-blue-500/10 to-transparent',
    iconColor: 'text-indigo-300',
  },
  {
    title: 'Advanced reasoning',
    description:
      'Tackle complex math, coding architecture, and multi-step logic with dedicated reasoning models.',
    iconName: 'BrainCircuit',
    badge: 'Deep Think',
    gradient: 'from-purple-500/20 via-fuchsia-500/10 to-transparent',
    iconColor: 'text-purple-300',
  },
  {
    title: 'Access to additional tools and features',
    description:
      'Unlock web browsing, custom GPTs, voice interaction, and new productivity tools as they roll out.',
    iconName: 'Layers',
    badge: 'Ecosystem Tools',
    gradient: 'from-teal-500/20 via-cyan-500/10 to-transparent',
    iconColor: 'text-teal-300',
  },
];

export const DISCLAIMER_POINTS = [
  'Free promotional offers are not guaranteed for everyone.',
  'Offer duration depends on the specific campaign.',
  'Some offers may require a payment method.',
  'Check the renewal date and future subscription price before accepting.',
  'Never share your password or OTP with third-party websites.',
  'Creating multiple accounts to bypass promotional eligibility is not recommended.',
];

export const FAQ_ITEMS = [
  {
    question: 'Is ChatGPT Plus free for everyone?',
    answer:
      'No. Free ChatGPT Plus access is only available through specific official promotions, partner campaigns, or referral programs. Eligibility depends on OpenAI’s active terms, your region, and your account status.',
  },
  {
    question: 'Can I get 3 or 6 months of free access?',
    answer:
      'Campaign durations vary. Some official or partner promotions offer 1 month, while select limited-time offers may provide 3 or more months. Always verify the exact promotional length displayed on the official checkout screen.',
  },
  {
    question: 'Do I need a new email address?',
    answer:
      'Only if the specific promotion states it is restricted to first-time or new ChatGPT accounts. If you already have an account, check your upgrade page first before deciding.',
  },
  {
    question: 'Is a payment method required?',
    answer:
      'Many promotional trials and referral offers require a valid payment method (such as a credit or debit card) during activation to confirm billing details, even if $0 is charged initially.',
  },
  {
    question: 'What happens after the promotional period?',
    answer:
      'Unless you cancel beforehand, your subscription typically converts into a paid monthly ChatGPT Plus plan at the standard rate shown during sign-up.',
  },
  {
    question: 'How can I cancel before being charged?',
    answer:
      'Open ChatGPT Settings, go to Subscription or Manage My Subscription, and select Cancel Plan before the renewal date shown in your billing details. You will keep access until the promotional period ends.',
  },
  {
    question: 'What if I cannot see the offer?',
    answer:
      'If no promotion appears on your upgrade page, the campaign may have ended, reached capacity, or not apply to your region or account. Check the official OpenAI Promotion Guidelines for current eligibility rules.',
  },
];
