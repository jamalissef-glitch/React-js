import UserList from "./UserList";

const App = () => {
  const users = [
    {
      id: 1,
      name: "Mohamed",
      email: "moha@gmail.com",
    },
  ];
  return (
    <>
      <UserList />
    </>
  );
};

export default App;
