import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.starter',
  appName: 'Starter',
  plugins: { SystemBars: { style: 'DARK' } },
  webDir: 'dist/android-starter/browser'
};

export default config;
