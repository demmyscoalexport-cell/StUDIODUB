export const user = {
  name: 'Alex Chen',
  email: 'alex@northlight.media',
  plan: 'Pro',
  credits: 142,
  avatar: 'AC',
}

export const stats = {
  videosTranslated: 847,
  languagesActive: 12,
  minutesUsed: 358,
  minutesTotal: 500,
  clipsGenerated: 234,
}

export const projects = [
  {
    id: '1',
    title: 'How to Build a Global Brand in 2025',
    channel: 'Northlight Media',
    source: 'English',
    targets: ['Spanish', 'French', 'Arabic'],
    status: 'processing' as const,
    progress: 68,
    duration: '18:42',
    date: 'Jun 6, 2026',
    thumbnail: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=320&h=180&fit=crop',
  },
  {
    id: '2',
    title: 'Sunday Service — Faith Over Fear',
    channel: 'Grace Community Church',
    source: 'English',
    targets: ['Spanish', 'Portuguese'],
    status: 'complete' as const,
    progress: 100,
    duration: '42:15',
    date: 'Jun 4, 2026',
    thumbnail: 'https://images.unsplash.com/photo-1438232992991-995b8418c877?w=320&h=180&fit=crop',
  },
  {
    id: '3',
    title: 'Product Launch Keynote 2026',
    channel: 'TechVision Inc',
    source: 'English',
    targets: ['Mandarin', 'Korean', 'German'],
    status: 'complete' as const,
    progress: 100,
    duration: '1:02:30',
    date: 'Jun 2, 2026',
    thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=320&h=180&fit=crop',
  },
  {
    id: '4',
    title: 'Cooking Masterclass: Italian Pasta',
    channel: 'Chef Marco',
    source: 'English',
    targets: ['French', 'Spanish'],
    status: 'queued' as const,
    progress: 0,
    duration: '24:08',
    date: 'Jun 1, 2026',
    thumbnail: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=320&h=180&fit=crop',
  },
  {
    id: '5',
    title: 'Quarterly Earnings Review Q2',
    channel: 'Finance Daily',
    source: 'English',
    targets: ['Mandarin'],
    status: 'failed' as const,
    progress: 45,
    duration: '35:20',
    date: 'May 28, 2026',
    thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=320&h=180&fit=crop',
  },
]

export const pipelineStages = ['Extract', 'Transcribe', 'Translate', 'Synthesise', 'Render', 'Ready']

export const languages = [
  { code: 'en', name: 'English', native: 'English', flag: '🇬🇧', region: 'European' },
  { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸', region: 'European' },
  { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷', region: 'European' },
  { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪', region: 'European' },
  { code: 'pt', name: 'Portuguese', native: 'Português', flag: '🇧🇷', region: 'Americas' },
  { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇸🇦', region: 'Middle Eastern' },
  { code: 'zh', name: 'Mandarin', native: '中文', flag: '🇨🇳', region: 'Asian' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳', region: 'Asian' },
  { code: 'ko', name: 'Korean', native: '한국어', flag: '🇰🇷', region: 'Asian' },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', flag: '🇰🇪', region: 'African' },
  { code: 'ja', name: 'Japanese', native: '日本語', flag: '🇯🇵', region: 'Asian' },
  { code: 'it', name: 'Italian', native: 'Italiano', flag: '🇮🇹', region: 'European' },
]

export const teamMembers = [
  { name: 'Alex Chen', email: 'alex@northlight.media', role: 'Owner', joined: 'Jan 2025', active: '2 min ago', avatar: 'AC' },
  { name: 'Sarah Kim', email: 'sarah@northlight.media', role: 'Admin', joined: 'Mar 2025', active: '1 hr ago', avatar: 'SK' },
  { name: 'Marcus Webb', email: 'marcus@northlight.media', role: 'Editor', joined: 'Apr 2025', active: '3 days ago', avatar: 'MW' },
  { name: 'Elena Rossi', email: 'elena@northlight.media', role: 'Viewer', joined: 'May 2025', active: '1 week ago', avatar: 'ER' },
]

export const testimonials = [
  { name: 'James Rivera', channel: 'Rivera Tech Reviews', subs: '1.2M', quote: 'Studiodub cut our localization time from weeks to hours. The voice quality is indistinguishable from native speakers.', avatar: 'JR' },
  { name: 'Pastor David Okonkwo', channel: 'Global Faith Network', subs: '480K', quote: 'We now reach congregations in 15 languages every Sunday. This platform changed our ministry.', avatar: 'DO' },
  { name: 'Mia Tanaka', channel: 'Tanaka Creative Agency', subs: '92K', quote: 'Our clients love the short clip generation. One long-form video becomes 20 social-ready clips automatically.', avatar: 'MT' },
]

export const pricingPlans = [
  { name: 'Creator', price: 29, minutes: 120, features: ['5 languages', 'Standard voices', 'SRT export', 'Email support'], popular: false },
  { name: 'Pro', price: 79, minutes: 500, features: ['20 languages', 'Premium voices', 'Short clips', 'Voice cloning', 'Priority support'], popular: true },
  { name: 'Studio', price: 199, minutes: 2000, features: ['50+ languages', 'All voice styles', 'Team seats (5)', 'White label', 'API access', 'Dedicated support'], popular: false },
]
