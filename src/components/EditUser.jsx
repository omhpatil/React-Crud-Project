import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getOneUser, editUser } from "../service/api";

import {
  FormControl,
  FormGroup,
  InputLabel,
  Input,
  Typography,
  Button,
  styled,
} from "@mui/material";

const Container = styled(FormGroup)`
  width: 50%;
  margin: 5% auto 0 auto;
  & > div {
    margin-top: 15px;
  }
`;

const initialValues = {
  name: "",
  username: "",
  email: "",
  phone: "",
};

const EditUser = () => {
  const [user, setUser] = useState(initialValues);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const loadUserData = async () => {
      let response = await getOneUser(id);   // ✅ fetch one user
      setUser(response.data);                // ✅ set form values
    };
    loadUserData();
  }, [id]);

  const onValueChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const editUserDetails = async () => {
    await editUser(id, user);   // ✅ update user
    navigate("/all");           // redirect back to list
  };

  return (
    <Container>
      <Typography variant="h4">EDIT USER</Typography>

      <FormControl>
        <InputLabel>Name</InputLabel>
        <Input
          onChange={onValueChange}
          name="name"
          value={user.name}
        />
      </FormControl>

      <FormControl>
        <InputLabel>Username</InputLabel>
        <Input
          onChange={onValueChange}
          name="username"
          value={user.username}
        />
      </FormControl>

      <FormControl>
        <InputLabel>Email</InputLabel>
        <Input
          onChange={onValueChange}
          name="email"
          value={user.email}
        />
      </FormControl>

      <FormControl>
        <InputLabel>Phone</InputLabel>
        <Input
          onChange={onValueChange}
          name="phone"
          value={user.phone}
        />
      </FormControl>

      <FormControl>
        <Button onClick={editUserDetails} variant="contained">
          Save Changes
        </Button>
      </FormControl>
    </Container>
  );
};

export default EditUser;
