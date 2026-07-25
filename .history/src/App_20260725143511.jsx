import LogginForm from "./LogginForm";

const App = () => {
  const users = [
    { id: 1, name: "MOHAMED", email: "moha@gmail.com" },
    { id: 2, name: "abdu", email: "abdow@gmail.com" },
  ];

  return (
    <div>
      <UserList users={users} />
    </div>
  );
};

export default App;
