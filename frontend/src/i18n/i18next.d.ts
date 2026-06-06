// Ambient type augmentation — must be a .d.ts file with NO top-level imports
// so TypeScript treats it as a global declaration, not a scoped module augmentation.
// Using `typeof import(...)` instead of a regular import keeps the file ambient.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: {
      translation: typeof import('./locales/ar.json')
    }
  }
}
