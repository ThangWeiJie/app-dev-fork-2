import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Components/AuthContext";

export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");;
    const navigate = useNavigate();
    const {login} = useAuth();

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const body = { email, password };

        try {
            await login(body);
            navigate('/main/about');
        }
        catch(err) {
            navigate('/err');
        }

        // const response = await fetch('http://localhost:3000/auth/login', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(body),
        // })

        // if(!response.ok) {
        //     navigate('/err');
        // } else {
        //     const {token, userObj} = await response.json();
        //     localStorage.setItem('jwt', token);
        //     navigate('/about');
        // }
    }

    function handleEmailChange(e: React.ChangeEvent<HTMLInputElement>) {
        setEmail(e.target.value);
    }

    function handlePasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
        setPassword(e.target.value);
    }

    return(
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <Paper sx={{ p: 4, width: 350 }}>
                <Typography variant="h5" gutterBottom>Login</Typography>
                <form onSubmit={handleSubmit} method="Post">
                    <TextField name="email" label="Email" fullWidth={true} margin="normal" onChange={handleEmailChange} placeholder="ex@gmail.com" required/>
                    <TextField type="password" name="password" label="Password" fullWidth={true} margin="normal" onChange={handlePasswordChange} required />
                    <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Login</Button>
                </form>
            </Paper>
        </Box>
    );
}