import UserList from "./UserList";

const App = () => {
  const users = [{ id: 1, name: "Mohamed", email: "moha@gmail.com" }];
  return (
    <div>
<UserList.users={users} />
    </div>
      
   
  );
};

export default App;
