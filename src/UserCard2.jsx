
import PropTypes from 'prop-types';

const UserCard2 = ({name, email}) => {

 return(
  <div>
   <h2>{name}</h2>
   <p>{email}</p>
  </div>
 )
}

UserCard2.propTypes = {
 name: PropTypes.string.isRequired,
 email: PropTypes.string.isRequired,
}


export default UserCard2;