import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { View } from "react-native";
import { Card, Text } from "react-native-paper";
import { styled } from "styled-components";

const CardCover = styled(Card.Cover)`
  margin-bottom: ${({ theme }) => theme.space.px8};
`;

const CardTitle = styled(Text)`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.body};
  padding: 0 ${({ theme }) => theme.space.px16};
  padding-top: ${({ theme }) => theme.space.px8};
`;

const CardAddress = styled(Text)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes.caption};
  padding: ${({ theme }) => theme.space.px16};
  padding-top: 0;
`;

const IconContainer = styled(View)`
  padding: ${({ theme }) => theme.space.px8} ${({ theme }) => theme.space.px16};
  flex-direction: row;
  align-items: center;
`;

const RatingContainer = styled(View)`
  flex-direction: row;
`;

const StatusContainer = styled(View)`
  flex: 1;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
`;

const CloseTemporary = styled(Text)`
  padding-right: ${({ theme }) => theme.space.px8};
  color: ${({ theme }) => theme.colors.text.error};
`;

export default function RestaurantCard() {
  const isCloseTemporary = true;

  return (
    <Card elevation={5}>
      <CardCover source={{ uri: "https://picsum.photos/700" }} />
      <CardTitle>Card Title</CardTitle>
      <IconContainer>
        <RatingContainer>
          <Ionicons name="star" size={20} color="orange" />
          <Ionicons name="star" size={20} color="orange" />
        </RatingContainer>
        <StatusContainer>
          {isCloseTemporary && (
            <CloseTemporary>CLOSED TEMPORARY</CloseTemporary>
          )}
          <MaterialCommunityIcons name="door-open" size={20} color={isCloseTemporary ? "red" : "green"} />
        </StatusContainer>
      </IconContainer>
      <CardAddress>Some Address</CardAddress>
    </Card>
  );
}
