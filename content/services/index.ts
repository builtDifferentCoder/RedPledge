import { aiAutomationService } from "./ai-automation";
import { appDevelopmentService } from "./app-development";
import { customSoftwareService } from "./custom-software";
import type { ServiceDetail } from "./schema";
import { supportMaintenanceService } from "./support-maintenance";
import { webDevelopmentService } from "./web-development";

export { aiAutomationService } from "./ai-automation";
export { appDevelopmentService } from "./app-development";
export { customSoftwareService } from "./custom-software";
export * from "./schema";
export { supportMaintenanceService } from "./support-maintenance";
export { webDevelopmentService } from "./web-development";

export const services: ServiceDetail[] = [
  aiAutomationService,
  webDevelopmentService,
  appDevelopmentService,
  customSoftwareService,
  supportMaintenanceService,
];

export function getAllServices(): ServiceDetail[] {
  return services;
}

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return services.find((service) => service.slug === slug);
}
