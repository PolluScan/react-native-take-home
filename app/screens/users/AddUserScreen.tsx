import * as S from "./styledComponents";
import UserList from "./UserList";
import CustomTextInput from "@components/TextInput";
import useAppDispatch from "@hooks/useAppDispatch";
import useAppSelector from "@hooks/useAppSelector";
import { addUser, clearData } from "@redux/reducers/users";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { formFields, CreateRequest, schema } from "@utils/validation";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const AddUserScreen = () => {
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.users.users);

  const {
    control,
    handleSubmit,
    formState: {},
  } = useForm<CreateRequest>({
    resolver: yupResolver(schema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const onSubmit = (values: CreateRequest) => {
    dispatch(addUser({ name: values.name, email: values.email }));
  };

  const clearUser = () => {
    dispatch(clearData());
  };

  return (
    <S.Container paddingTop={insets.top}>
      <S.HeaderTitle>User Profile Manager</S.HeaderTitle>

      <S.Wrapper>
        <Controller
          control={control}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <CustomTextInput
              label={formFields.name.label}
              placeholder="Enter name"
              value={value}
              onChangeText={(text) => {
                onChange(text);
              }}
              error={error?.message ?? undefined}
            />
          )}
          name={"name"}
        />

        <Controller
          control={control}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <CustomTextInput
              label={formFields.email.label}
              placeholder="Enter email"
              value={value}
              onChangeText={(text) => {
                onChange(text);
              }}
              error={error?.message ?? undefined}
            />
          )}
          name={"email"}
        />

        <S.AddUserButton onPress={handleSubmit(onSubmit)}>
          <S.AddUserText>Add User</S.AddUserText>
        </S.AddUserButton>

        <UserList />

        {users.length > 0 ? (
          <S.ClearUserButton onPress={clearUser}>
            <S.ClearUserText>Clear All</S.ClearUserText>
          </S.ClearUserButton>
        ) : null}
      </S.Wrapper>
    </S.Container>
  );
};

export default AddUserScreen;
