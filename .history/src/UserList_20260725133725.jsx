const UserList = ({ users }) => {

  return (
    <div>
      <h2>User List</h2>
      {users.length > 0 ? (
        <ul>
          {users.map((user) => 
          )}
        </ul>
      )}
    </div>
  )
  
}
export default UserList;
