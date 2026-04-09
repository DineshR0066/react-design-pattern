import { useState } from 'react';
import { useLogin } from '../api/hooks'
import { Button, Container, TextField } from '@mui/material';
import { useForm } from 'react-hook-form';

export function LoginUser() {
      const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm();

    const loginMutation = useLogin();
    const [email, setEmail]= useState("ramdinesh2709@gmail.com");
    const [password, setPassword] = useState("dinesh"); 
    const handleClick = () => {
        loginMutation.mutate({email, password})
    }
    return(
        <Container> 
            <form>
                <TextField
                label="email"
                >

                </TextField>

                <TextField
                    label="password"
                    type='password'
                    >
                    
                </TextField>
                <Button onClick={handleClick} > Login</Button>
            </form>
            
        </Container>
       
    )
}