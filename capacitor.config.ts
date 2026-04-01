import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.socratic.app',
  appName: 'Socratic',
  webDir: 'dist',
  plugins: {
    // The Preferences plugin is configured to write to a shared App Group
    // so the iOS Widget Extension and Android AppWidget can both read this data.
    Preferences: {
      group: 'group.com.socratic.app'
    }
  },
  ios: {
    // This must match the App Group you create in Xcode Signing & Capabilities
    // for BOTH the main App target and the Widget Extension target.
    preferredContentMode: 'mobile'
  }
};

export default config;
