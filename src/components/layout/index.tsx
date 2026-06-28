import type { PropsWithChildren } from "react";
import { ThemedLayout, ThemedTitle } from "@refinedev/antd";
import { Header } from "./header";

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <ThemedLayout 
    Header={Header}
    Title = {(titleProps) => <ThemedTitle {...titleProps} />}
    >
      {children}
    </ThemedLayout>
  );
};