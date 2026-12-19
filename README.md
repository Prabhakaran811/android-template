# Angular Android starter

Angular 21 standalone components, routing, CSS, Vitest and Capacitor 8. The native Android project is tracked in Git. Each clone gets its own working copy.

## Start a new app on Windows

Install Node 22.12+ (22.x) or Node 24 LTS, Git, Android Studio, Android SDK 36 and JDK 21. Set JAVA_HOME to the JDK and ANDROID_HOME to the SDK. On the original workstation these PowerShell settings work for the current terminal:

```powershell
$env:JAVA_HOME = "$env:USERPROFILE\.jdks\jbr-21.0.11"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
```

From the directory where you want your new project, run:

```powershell
git clone C:\Projects\android-app-clone my-app
cd my-app
git remote rename origin template
npm ci
npm run setup -- "My App" com.mycompany.myapp
npm run android
```

Choose your own display name and unique reverse-domain ID before running setup. Run setup once per new clone. Use simple English letters, numbers, spaces, dots, hyphens or underscores for the name and lowercase Java package segments for the ID. Keep the internal Angular workspace name unchanged so Capacitor can find the build output.

In Android Studio, wait for Gradle sync, choose an emulator or USB debugging device and click Run. First builds need internet access. To save your new app, commit its changes and add your own empty Git repository as origin. Keep the template remote for reference.

## Development

- Edit src/app/app.html, app.css and app.ts for the starter screen. Add routes in src/app/app.routes.ts.
- npm start serves a browser preview at http://localhost:4200.
- npm test -- --watch=false runs the counter test.
- npm run sync rebuilds the web app and copies changes and plugins into Android. Run this after web changes before using Android Studio Run.
- npm run device builds and launches on a connected device or emulator.
- npm run apk builds a Windows debug APK at android/app/build/outputs/apk/debug/app-debug.apk.

Replace the default icons and splash screen before release. Configure release signing separately and keep keys and passwords out of Git.
