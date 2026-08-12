"use client";

import { Frame, Map, PieChart } from "lucide-react";

const icons = {
  Frame: Frame,
  Map: Map,
  PieChart: PieChart,
};

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

type Project = {
  name: string;
  url: string;
  icon: keyof typeof icons;
};

const projects = [
  {
    name: "Products",
    url: "#",
    icon: "Frame",
  },
  {
    name: "Suppliers",
    url: "#",
    icon: "Map",
  },
  {
    name: "Warehouse",
    url: "#",
    icon: "PieChart",
  },
] satisfies Project[];

export default function SideContent() {
  return (
    <SidebarGroup>
      <SidebarMenu>
        {projects.map((item) => {
          const Icon = icons[item.icon];

          return (
            <SidebarMenuItem key={item.name}>
              <SidebarMenuButton>
                <a href={item.url} className="flex items-center gap-2">
                  <Icon className="size-4 shrink-0" />
                  <span>{item.name}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
