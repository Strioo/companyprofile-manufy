export type ServiceIcon = "settings" | "factory" | "download" | "boxes";

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: ServiceIcon;
};

export const services: Service[] = [
  {
    id: "cnc",
    title: "Custom CNC Machining",
    description: "Precision parts for complex programs with tight, repeatable tolerances.",
    icon: "settings",
  },
  {
    id: "molding",
    title: "Injection Molding",
    description: "High-volume plastic production backed by precise process engineering.",
    icon: "factory",
  },
  {
    id: "fabrication",
    title: "Metal Fabrication",
    description: "Expert cutting, forming, welding, and finishing for durable assemblies.",
    icon: "download",
  },
  {
    id: "assembly",
    title: "Assembly & Packaging",
    description: "Streamlined finishing from final assembly through protected delivery.",
    icon: "boxes",
  },
];
