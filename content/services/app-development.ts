import { type ServiceDetail, ServiceDetailSchema } from "./schema";

export const appDevelopmentService: ServiceDetail = ServiceDetailSchema.parse({
  slug: "app-development",
  title: "App Development",
  oneLinePitch:
    "Native iOS, Android, and Flutter mobile applications engineered for fluid 120Hz performance and offline resilience.",
  problem: {
    headline:
      "Buggy Mobile Builds & Poor Offline Handling Frustrate Mobile Users",
    description:
      "Users abandon apps that stutter, drop state during intermittent network connectivity, or feel like wrapped mobile websites rather than snappy, native experiences.",
    painPoints: [
      "Frequent mobile app crashes and unhandled network drops in the field",
      "Inconsistent UI behaviors between iOS and Android codebases",
      "Sluggish rendering and unresponsive gesture interactions",
      "Prolonged App Store and Google Play rejection cycles due to permission bugs",
    ],
  },
  whatWeBuild: [
    {
      title: "Cross-Platform Flutter Applications",
      description:
        "Unified multi-platform apps sharing a single clean Dart codebase with 60–120 FPS rendering and native platform channel bridges.",
      features: [
        "Pixel-perfect cross-platform layouts",
        "Hardware camera, Bluetooth, and biometric sensor APIs",
        "App Store & Google Play automated release pipelines",
      ],
    },
    {
      title: "Offline-First Data Sync Engines",
      description:
        "Local SQLite / drift embedded databases with automatic background synchronization and optimistic conflict resolution.",
      features: [
        "Instant local read/write performance",
        "Deterministic sync conflict resolution",
        "Background queued task orchestration",
      ],
    },
    {
      title: "Native iOS & Android Modules",
      description:
        "Custom Swift and Kotlin modules for deep platform integration, low-level background geolocation, and push notification services.",
      features: [
        "Native Swift / SwiftUI & Kotlin modules",
        "Apple APNs & Google Firebase Cloud Messaging",
        "In-app purchase and subscription verification",
      ],
    },
  ],
  processSteps: [
    {
      stepNumber: 1,
      title: "Mobile UX & Protocol Design",
      description:
        "We map touch targets, navigation hierarchies, offline storage schemas, and push notification payload contracts.",
      deliverables: [
        "Mobile Wireframes",
        "Data Sync Contract",
        "Device Matrix Spec",
      ],
    },
    {
      stepNumber: 2,
      title: "Core Architecture & State Setup",
      description:
        "We establish modular state management, local database schemas, and API client layers with automated mock fixtures.",
      deliverables: [
        "Clean Architecture Core",
        "Local Database Layer",
        "Test Stubs",
      ],
    },
    {
      stepNumber: 3,
      title: "UI Polish & Hardware Integration",
      description:
        "We craft pixel-perfect tactile interfaces with haptic feedback, camera integration, and smooth gesture transitions.",
      deliverables: [
        "Interactive Staging APK / TestFlight",
        "Hardware Integration Tests",
      ],
    },
    {
      stepNumber: 4,
      title: "Store Submission & Production Release",
      description:
        "Complete submission management through Apple App Store Connect and Google Play Console with crash telemetry.",
      deliverables: [
        "Store Approval",
        "Crashlytics Telemetry",
        "Post-Launch Monitoring",
      ],
    },
  ],
  stack: [
    { name: "Flutter & Dart", category: "Cross-Platform" },
    { name: "Swift / iOS", category: "Native Apple" },
    { name: "Kotlin / Android", category: "Native Google" },
    { name: "SQLite / Drift", category: "Offline Storage" },
    { name: "Firebase", category: "Push & Telemetry" },
    { name: "Fastlane", category: "CI/CD App Deployment" },
  ],
  faqs: [
    {
      question: "Should we build native Swift/Kotlin or Flutter?",
      answer:
        "For 90% of business applications, Flutter provides 120Hz native performance while reducing delivery timeline and maintenance overhead by nearly half. If your app requires custom ARKit or low-level kernel drivers, we build native Swift/Kotlin.",
    },
    {
      question:
        "How do you handle offline functionality when connection drops?",
      answer:
        "We engineer offline-first architectures where user actions write immediately to local SQLite storage with optimistic UI updates, syncing seamlessly with your backend once network connection is re-established.",
    },
    {
      question: "Do you handle the App Store and Google Play approval process?",
      answer:
        "Yes, from provisioning profiles and privacy manifests to store listing assets and review responses, we handle the entire approval cycle through launch.",
    },
  ],
  relatedWorkSlugs: ["pulse-field-operations"],
  accentColorToken: "mint",
});
