import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

import { BookOpen, Dumbbell, NotebookPen, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/logo/logo";
import { AuthProvider } from "@/lib/auth/context";
import UserMenu from "@/components/auth/user-menu";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Mind Lodger",
  description: "Track habits like books, gym, and journaling",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <SidebarProvider>
            <div className="flex min-h-screen w-full">
              <Sidebar className="w-64 shrink-0">
                <SidebarHeader className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Logo className="h-7 w-auto text-foreground" />
                    <span className="text-md font-semibold"> HabitFlow</span>
                  </div>
                </SidebarHeader>

                <SidebarContent>
                  <SidebarGroup>
                    <SidebarGroupLabel>Habits</SidebarGroupLabel>

                    <SidebarGroupContent>
                      <SidebarMenu>
                        <SidebarMenuItem>
                          <SidebarMenuButton asChild>
                            <Link href="/dashboard">
                              <LayoutDashboard className="mr-2 h-4 w-4" />
                              Dashboard
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>

                        <SidebarMenuItem>
                          <SidebarMenuButton asChild>
                            <Link href="/books">
                              <BookOpen className="mr-2 h-4 w-4" />
                              Books
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>

                        <SidebarMenuItem>
                          <SidebarMenuButton disabled>
                            <Dumbbell className="mr-2 h-4 w-4" />
                            Gym
                          </SidebarMenuButton>
                        </SidebarMenuItem>

                        <SidebarMenuItem>
                          <SidebarMenuButton disabled>
                            <NotebookPen className="mr-2 h-4 w-4" />
                            Journal
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      </SidebarMenu>
                    </SidebarGroupContent>
                  </SidebarGroup>
                </SidebarContent>

                <SidebarFooter className="p-4">
                  <UserMenu />
                </SidebarFooter>
              </Sidebar>

              {/* Main content */}
              <main className="flex-1 bg-background p-6">{children}</main>
            </div>
          </SidebarProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
