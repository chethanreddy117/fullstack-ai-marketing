"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Menu, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import SidebarNav from "./SidebarNav";
import SidebarToggle from "./SidebarToggle";
import { useUser } from "@clerk/nextjs";
import UserProfileSection from "./UserProfileSection";

const MOBILE_WINDOW_WIDTH_LIMIT = 1024;

function Sidebar() {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { isSignedIn } = useUser();
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      const calculatedIsMobile = window.innerWidth < MOBILE_WINDOW_WIDTH_LIMIT;
      setIsMobile(calculatedIsMobile);
      if (calculatedIsMobile) {
        setIsCollapsed(false);
      } else {
        setIsOpen(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        if (isMobile && isOpen) setIsOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutsideClick);
    return () => window.removeEventListener("mousedown", handleOutsideClick);
  }, [isMobile, isOpen]);

  const toggleSidebar = () => {
    if (isMobile) {
      setIsOpen((prev) => !prev);
    } else {
      setIsCollapsed((prev) => !prev);
    }
  };

  return (
    <div>
      {/* Mobile hamburger button */}
      {isMobile && (
        <button
          onClick={toggleSidebar}
          className={cn(
            "fixed top-4 left-4 z-50 w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-200",
          )}
          style={{
            background: "rgba(15,18,25,0.9)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(108,99,255,0.2)",
          }}
        >
          {isOpen ? (
            <X className="h-5 w-5 text-[#A89CFF]" />
          ) : (
            <Menu className="h-5 w-5 text-[#8B95A8]" />
          )}
        </button>
      )}

      {/* Sidebar panel */}
      {(!isMobile || isOpen) && (
        <div
          ref={sidebarRef}
          className={cn(
            "flex flex-col h-screen transition-all duration-300 overflow-y-auto",
            // Mobile overlay
            isMobile
              ? `fixed inset-y-0 left-0 z-40 w-64 transform ${
                  isOpen ? "translate-x-0" : "-translate-x-full"
                }`
              : // Desktop sticky
                `sticky top-0 ${isCollapsed ? "w-[72px]" : "w-60"}`
          )}
          style={{
            background: "#0F1219",
            borderRight: "1px solid rgba(108,99,255,0.1)",
          }}
        >
          {/* Logo area */}
          <div
            className={cn(
              "flex items-center gap-3 px-4 py-5",
              isCollapsed && !isMobile && "justify-center px-0"
            )}
            style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div
              className="w-9 h-9 flex-shrink-0 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
                boxShadow: "0 0 16px rgba(108,99,255,0.45)",
              }}
            >
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            {(!isCollapsed || isMobile) && (
              <span
                className="font-bold text-sm leading-tight"
                style={{
                  background: "linear-gradient(90deg, #A89CFF, #00D4FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Luminescence AI
              </span>
            )}
          </div>

          {/* Nav items */}
          <div className="flex-1 py-4">
            <SidebarNav isMobile={isMobile} isCollapsed={isCollapsed && !isMobile} />
          </div>

          {/* User profile */}
          {isSignedIn && (
            <UserProfileSection
              isMobile={isMobile}
              isCollapsed={isCollapsed && !isMobile}
            />
          )}

          {/* Collapse toggle (desktop only) */}
          {!isMobile && (
            <SidebarToggle
              isCollapsed={isCollapsed}
              toggleSidebar={toggleSidebar}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default Sidebar;
