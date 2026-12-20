export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/demo/launch', label: 'Launch Demo', pageFile: 'LaunchDemoPage' },
  { path: '/demo/pro', label: 'Pro Demo', pageFile: 'ProDemoPage' },
  { path: '/demo/max', label: 'Max Demo', pageFile: 'MaxDemoPage' },
];
