import styled from "styled-components/native";
import { SafeAreaProvider } from "react-native-safe-area-context";

const View = styled.View`
  flex: 1;
`;

export interface AppViewProps {
  children: React.ReactNode;
}

export default function AppView({ children }: AppViewProps) {
  return (
    <SafeAreaProvider>
      <View>{children}</View>
    </SafeAreaProvider>
  );
}
