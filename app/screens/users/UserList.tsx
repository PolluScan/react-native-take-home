import { Text, FlatList } from "react-native";

import { User } from "@models/User";
import * as S from "./styledComponents";
import useAppSelector from "@hooks/useAppSelector";

const UserItem = ({ name }: { name: string }) => {
  return (
    <S.UserItemWrapper>
      <Text>{name}</Text>
    </S.UserItemWrapper>
  );
};

const UserList = () => {
  const users = useAppSelector((state) => state.users.users);

  const renderItem = ({ item }: { item: User }) => {
    return <UserItem name={item.name} />;
  };

  return <FlatList data={users} renderItem={renderItem} />;
};

export default UserList;
