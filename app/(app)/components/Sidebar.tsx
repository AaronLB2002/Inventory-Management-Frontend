import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import SideFooter from "./SideFooter";
import SideHeader from "./SideHeader";
import SideContent from "./SideContent";
import { getProfile } from "@/api/user";

export async function AppSidebar() {
  const user = await getProfile();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        {" "}
        <SideHeader /> <Separator />
      </SidebarHeader>
      <SidebarContent>
        <SideContent />
      </SidebarContent>

      <SidebarFooter>
        <Separator /> <SideFooter user={user} />
      </SidebarFooter>
    </Sidebar>
  );
}
