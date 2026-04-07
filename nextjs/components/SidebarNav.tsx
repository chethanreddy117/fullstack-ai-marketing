import React from "react";
import Link from "next/link";
import { Home, LayoutTemplate, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

interface SidebarNavProps {
  isMobile: boolean;
  isCollapsed: boolean;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  isActive: (pathname: string) => boolean;
}

function SidebarNav({ isMobile, isCollapsed }: SidebarNavProps) {
  const pathname = usePathname();

  const navItems: NavItem[] = [
    {
      href: "/projects",
      label: "Projects",
      icon: Home,
      isActive: (p) => p === "/projects" || p.startsWith("/project/"),
    },
    {
      href: "/templates",
      label: "Templates",
      icon: LayoutTemplate,
      isActive: (p) => p === "/templates" || p.startsWith("/template/"),
    },
    {
      href: "/settings",
      label: "Settings",
      icon: Settings,
      isActive: (p) => p === "/settings",
    },
  ];

  return (
    <nav className="px-2 space-y-1">
      {navItems.map((item) => {
        const active = item.isActive(pathname);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
              isCollapsed && !isMobile && "justify-center px-0",
              active ? "nav-active" : ""
            )}
            style={
              !active
                ? {
                    color: "#8B95A8",
                  }
                : {}
            }
            onMouseEnter={(e) => {
              if (!active) {
                (e.currentTarget as HTMLElement).style.background = "rgba(108,99,255,0.07)";
                (e.currentTarget as HTMLElement).style.color = "#C4BDFF";
              }
            }}
            onMouseLeave={(e) => {
              if (!active) {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "#8B95A8";
              }
            }}
          >
            {/* Left accent bar for active */}
            <div className="flex items-center gap-3 w-full">
              <Icon
                className={cn(
                  "flex-shrink-0 w-5 h-5 transition-colors duration-200",
                  active ? "text-[#A89CFF]" : "text-[#8B95A8]"
                )}
              />
              {(!isCollapsed || isMobile) && (
                <span
                  className={cn(
                    "text-sm font-medium transition-colors duration-200",
                    active ? "text-[#A89CFF]" : "text-[#8B95A8]"
                  )}
                >
                  {item.label}
                </span>
              )}
            </div>
          </Link>
        );
      })}
    </nav>
  );
}

export default SidebarNav;
