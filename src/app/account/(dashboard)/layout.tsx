import React, { ReactNode } from "react";
import DashboardLayoutWrapper from "@/components/common/DashboardLayoutWrapper";

export default function DashboardLayout({children}: Readonly<{children: ReactNode}>) {
    return (
        <DashboardLayoutWrapper>
            {children}
        </DashboardLayoutWrapper>
    );
}
