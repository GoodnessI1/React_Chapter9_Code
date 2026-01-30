import { useParams } from "react-router-dom";

function User() {
  const params = useParams();
  const userId = params.id;

  return <h1>User ID: {userId}</h1>;
}

export default User;
