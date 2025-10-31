import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function Login() {

    const [text, setText] = useState("");
    const navigate = useNavigate();

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        navigate("/about");
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setText(e.target.value);
    }

    return(
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <Paper sx={{ p: 4, width: 350 }}>
                <Typography variant="h5" gutterBottom>Login</Typography>
                <form onSubmit={handleSubmit} method="Post">
                    <TextField name="email" label="Email" fullWidth={true} margin="normal" onChange={handleChange} />
                    <TextField type="password" name="password" label="Password" fullWidth={true} margin="normal" onChange={handleChange} />
                    <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Login</Button>
                </form>
            </Paper>
        </Box>
    );
}