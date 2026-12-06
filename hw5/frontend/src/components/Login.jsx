// Gabriel J 12/6/26 ~ 1600

import { useState } from 'react';
import axios from 'axios';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Snackbar from '@mui/material/Snackbar';

import StudentTable from './StudentTable';
import { LOG_URL } from '../api/APIs';

import '../App.css';


// Adds the saved JWT to every request except the login itself
axios.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("jwt");
  if (token && config.url !== LOG_URL) {
    config.headers.Authorization = token;
  }
  return config;
});

// Landing page: shows StudentTable once the user is authenticated
function Login() {
  const [user, setUser] = useState({
    username: '',
    password: ''
  });
  const [isAuthenticated, setAuth] = useState(false);
  const [open, setOpen] = useState(false);

  const handleChange = (event) => {
    setUser({ ...user, [event.target.name]: event.target.value });
  };

  const handleLogin = () => {
    axios.post(LOG_URL, user, {
      headers: { 'Content-Type': 'application/json' }
    })
    .then(res => {
      const jwtToken = res.headers.authorization; // "Bearer <token>"
      if (jwtToken) {
        sessionStorage.setItem("jwt", jwtToken);
        setAuth(true);
      }
    })
    .catch(() => setOpen(true));
  };

  // Resets the JWT and the form so the user has to log in again
  const handleLogout = () => {
    sessionStorage.setItem("jwt", "");
    setUser({ username: '', password: '' });
    setAuth(false);
  
  };

  if (isAuthenticated) {
    return <StudentTable logOut={handleLogout} />;
  }

  return (
    <>
    <div className="App-header">
      <img className="App-logo" src="/logo.png" alt="BG Logo"/>
      <h1>CS4010 | HW5 </h1>
      <h4>StudentTable Management</h4>
    <Stack spacing={2} alignItems="center" mt={0.67}>
      <TextField
        name="username"
        label="Username"
        onChange={handleChange} />
      <TextField
        type="password"
        name="password"
        label="Password"
        onChange={handleChange} />
      <Button
        variant="outlined"
        color="primary"
        onClick={handleLogin}>
          Login
      </Button>
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        message="Login failed: Check your username and password"
      />
    </Stack>
    </div>
    </>
  );
}

export default Login;
