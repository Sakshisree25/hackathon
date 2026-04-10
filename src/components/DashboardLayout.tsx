import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { alerts } from "@/data/mockData";
import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export function DashboardLayout({ children, title, subtitle }: Props) {
  const unresolvedAlerts = alerts.filter((a) => !a.resolved).length;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 flex items-center justify-between border-b border-border/40 px-6 bg-card/60 backdrop-blur-2xl shrink-0 sticky top-0 z-30">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground transition-colors duration-300" />
              <div>
                <h2 className="text-base font-semibold tracking-tight">{title}</h2>
                {subtitle && <p className="text-xs text-muted-foreground font-medium">{subtitle}</p>}
              </div>
            </div>
            <Link to="/alerts" className="relative p-2.5 rounded-2xl hover:bg-secondary transition-all duration-300 group">
              <Bell className="h-[18px] w-[18px] text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
              {unresolvedAlerts > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold shadow-lg shadow-primary/30">
                  {unresolvedAlerts}
                </span>
              )}
            </Link>
          </header>
          <main className="flex-1 overflow-auto p-5 md:p-8">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
