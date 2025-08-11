import { Lato_400Regular } from "@expo-google-fonts/lato";
import { Oswald_400Regular, useFonts } from "@expo-google-fonts/oswald";
import { SafeAreaView, StatusBar } from "react-native";
import { styled, ThemeProvider } from "styled-components";
import { theme } from "../assets/theme";
import RestaurantsScreen from "./features/restaurants/screens/restaurants.screen";

const SafeAreaViewContainer = styled(SafeAreaView)`
  flex: 1;
  ${StatusBar.currentHeight && `margin-top: ${StatusBar.currentHeight}px`};
`;

export default function Index() {
  const [fontsLoaded] = useFonts({
    Oswald_400Regular,
    Lato_400Regular,
  });

  if (!fontsLoaded) return null;

  return (
    <ThemeProvider theme={theme}>
      <SafeAreaViewContainer>
        <RestaurantsScreen />
      </SafeAreaViewContainer>
    </ThemeProvider>
  );
}
