import type { AppLanderConfig } from './src/types/config';

export const config: AppLanderConfig = {
  app: {
    name: 'YourApp',
    tagline: 'Your productivity, reimagined.',
    description:
      'A beautifully designed app that helps you stay focused, build habits, and achieve your goals with ease.',
    icon: '/assets/icon.png',
    appStoreUrl: 'https://apps.apple.com/app/yourapp/id000000000',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.yourapp',
    websiteUrl: 'https://yourapp.com',
  },

  theme: {
    preset: 'apple-dark',
    // Override any preset colors:
    // colors: {
    //   primary: '#0071E3',
    //   accent: '#FF6B35',
    // },
    // font: {
    //   heading: 'Inter',
    //   body: 'Inter',
    // },
    // borderRadius: 'lg',
    // darkMode: true,
  },

  hero: {
    headline: 'Change Your Life\nOne Day at a Time',
    subheadline:
      'Track your habits, build streaks, and see your progress with beautiful visualizations.',
    heroScreenshot: '/assets/screenshots/screenshot-1.png',
  },

  screenshots: {
    images: [
      '/assets/screenshots/screenshot-1.png',
      '/assets/screenshots/screenshot-2.png',
      '/assets/screenshots/screenshot-3.png',
      '/assets/screenshots/screenshot-4.png',
      '/assets/screenshots/screenshot-5.png',
    ],
    deviceType: 'iphone-15-pro',
  },

  features: [
    {
      icon: 'chart-bar',
      title: 'Beautiful Analytics',
      description: 'See your progress with stunning charts and visualizations.',
    },
    {
      icon: 'bell',
      title: 'Smart Reminders',
      description: 'Never miss a habit with intelligent, context-aware reminders.',
    },
    {
      icon: 'palette',
      title: 'Custom Themes',
      description: 'Personalize your experience with beautiful themes and colors.',
    },
    {
      icon: 'shield',
      title: 'Privacy First',
      description: 'Your data stays on your device. No accounts required.',
    },
    {
      icon: 'smartphone',
      title: 'Home Widgets',
      description: 'Track your habits right from your home screen.',
    },
    {
      icon: 'zap',
      title: 'Lightning Fast',
      description: 'Built with performance in mind. No loading screens.',
    },
  ],

  reviews: [
    {
      author: 'Sarah M.',
      rating: 5,
      text: "This app completely changed my daily routine. I've been using it for 3 months and I've never been more consistent.",
      date: '2024-11-15',
    },
    {
      author: 'James K.',
      rating: 5,
      text: "The best habit tracker I've ever used. Simple, beautiful, and it actually works.",
      date: '2024-10-28',
    },
    {
      author: 'Maria L.',
      rating: 5,
      text: 'Love the minimalist design and the streak feature keeps me motivated every day.',
      date: '2024-12-01',
    },
    {
      author: 'David R.',
      rating: 4,
      text: 'Great app for building habits. The widgets are a game changer for staying on track.',
      date: '2024-09-20',
    },
  ],

  socialProof: {
    appStoreRating: 4.8,
    appStoreReviewCount: 12000,
    playStoreRating: 4.6,
    playStoreReviewCount: 8500,
    totalUsers: 500000,
    avatars: [
      '/assets/avatars/avatar-1.png',
      '/assets/avatars/avatar-2.png',
      '/assets/avatars/avatar-3.png',
    ],
  },

  nav: {
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Blog', href: '/blog' },
    ],
    showDownloadButton: true,
  },

  footer: {
    developer: 'Your Name',
    email: 'hello@yourapp.com',
    socialLinks: {
      twitter: 'https://twitter.com/yourapp',
      github: 'https://github.com/yourapp',
      instagram: 'https://instagram.com/yourapp',
    },
    copyright: '2024 Your Name. All rights reserved.',
  },

  seo: {
    title: 'YourApp - Your productivity, reimagined.',
    description:
      'A beautifully designed app that helps you stay focused, build habits, and achieve your goals.',
    ogImage: '/assets/og-image.png',
    keywords: ['habit tracker', 'productivity', 'iOS app', 'Android app'],
  },

  legal: {
    privacyPolicy: {
      effectiveDate: '2024-01-01',
      sections: [
        {
          title: 'Information We Collect',
          content:
            'We do not collect any personal information. All your data is stored locally on your device and is never transmitted to our servers.',
        },
        {
          title: 'Data Storage',
          content:
            'All app data is stored locally on your device using secure on-device storage. We do not have access to your data.',
        },
        {
          title: 'Third-Party Services',
          content:
            'Our app does not use any third-party analytics or tracking services. Your privacy is our top priority.',
        },
        {
          title: 'Changes to This Policy',
          content:
            'We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.',
        },
        {
          title: 'Contact Us',
          content:
            'If you have any questions about this privacy policy, please contact us at hello@yourapp.com.',
        },
      ],
    },
    termsOfService: {
      effectiveDate: '2024-01-01',
      sections: [
        {
          title: 'Terms of Use',
          content:
            'By downloading and using this app, you agree to these terms of service. Please read them carefully.',
        },
        {
          title: 'License',
          content:
            'We grant you a limited, non-exclusive, non-transferable license to use the app for personal, non-commercial purposes.',
        },
        {
          title: 'Disclaimer',
          content:
            'The app is provided "as is" without warranty of any kind. We are not responsible for any damages arising from the use of this app.',
        },
        {
          title: 'Contact',
          content:
            'For any questions regarding these terms, please contact us at hello@yourapp.com.',
        },
      ],
    },
  },

  blog: {
    enabled: true,
    postsDirectory: 'content/blog',
  },

  background: {
    particles: true,
    particleCount: 40,
    connectLines: true,
    mouseInteraction: true,
  },
};
