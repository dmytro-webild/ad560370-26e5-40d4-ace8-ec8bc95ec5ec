export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/book', label: 'Book 15-Min', pageFile: 'BookPage' },
  { path: '/book30', label: 'Book 30-Min', pageFile: 'Book30Page' },
  { path: '/start', label: 'Get Free Mockup', pageFile: 'StartPage' },
  { path: '/feedback', label: 'Feedback', pageFile: 'FeedbackPage' },
  { path: '/agreement', label: 'Agreement', pageFile: 'AgreementPage' },
  { path: '/privacy', label: 'Privacy Policy', pageFile: 'PrivacyPage' },
];
