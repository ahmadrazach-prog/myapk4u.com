import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.myapk4u.app',
  appName: 'MyAPK4U',
  webDir: 'dist',
  backgroundColor: '#020617',
  server: {
    // Serve bundled static assets from dist/ over HTTPS scheme for instant offline startup,
    // while allowing seamless navigation and fallback requests to https://myapk4u.com.
    androidScheme: 'https',
    iosScheme: 'https',
    hostname: 'myapk4u.com',
    allowNavigation: ['myapk4u.com', '*.myapk4u.com'],
    errorPath: '404.html',
  },
  android: {
    backgroundColor: '#020617',
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  ios: {
    backgroundColor: '#020617',
    contentInset: 'automatic',
    limitsNavigationsToAppBoundDomains: false,
    preferredContentMode: 'mobile',
  },
  plugins: {
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#020617',
      overlaysWebView: false,
    },
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 1200,
      backgroundColor: '#020617',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP',
    },
  },
};

export default config;
