import styled from "styled-components/native";

import ColorsConstants from "@constants/colors";

export const Container = styled.View`
  flex: 1;
  align-items: center;
  padding: ${(props) => props.paddingTop}px 0 0 0;
  background-color: ${ColorsConstants.WHITE};
`;

export const Wrapper = styled.View`
  margin-top: 50px;
  padding: 30px;
  width: 100%;
`;

export const HeaderTitle = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: ${ColorsConstants.DARK};
`;

export const AddUserButton = styled.TouchableOpacity`
  background-color: ${ColorsConstants.BLUE};
  padding: 12px;
  border-radius: 6px;
  margin-top: 20;
  align-items: "center";
`;

export const AddUserText = styled.Text`
  color: ${ColorsConstants.WHITE};
  font-size: 16px;
  font-weight: 600;
  text-align: center;
`;

export const UserItemWrapper = styled.View`
  padding: 10px;
  background-color: ${ColorsConstants.WHITE_01};
  margin-top: 5px;
`;

export const ClearUserButton = styled.TouchableOpacity`
  background-color: ${ColorsConstants.RED};
  padding: 12px;
  border-radius: 6px;
  margin-top: 15;
  align-items: "center";
`;

export const ClearUserText = styled.Text`
  color: ${ColorsConstants.WHITE};
  font-size: 16px;
  text-align: center;
`;
