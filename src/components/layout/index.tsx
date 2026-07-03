import { ThemedLayout, ThemedTitle } from "@refinedev/antd";
import { Header } from "./header";

export const Layout = ({ children }: React.PropsWithChildren) => {
  return (
    <ThemedLayout
      Header={() => <Header/>}
      Title={({ collapsed}) =>(<ThemedTitle  collapsed={collapsed} text="EASY MANAGER"/>)}
    >
      {children}
    </ThemedLayout>
  );
};
