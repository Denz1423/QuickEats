import { View } from "react-native";
import { Searchbar } from "react-native-paper";
import { styled } from "styled-components";
import RestaurantCard from "../components/restaurantCard";

const SearchContainer = styled(View)`
  padding: ${({ theme }) => theme.sizes.px16};
`;

const ListContainer = styled(View)`
  flex: 1;
  padding: ${({ theme }) => theme.sizes.px16};
`;

export default function RestaurantsScreen() {
  return (
    <>
      <SearchContainer>
        <Searchbar value={""} />
      </SearchContainer>
      <ListContainer>
        <RestaurantCard />
      </ListContainer>
    </>
  );
}
