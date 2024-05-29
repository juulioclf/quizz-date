import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export const InputLogin = ({
    value,
    error,
    helperMessage,
    onChange 
}: any) => {
  return (
    <Box
      component="form"
      sx={{
        '& .MuiTextField-root': { m: 1, width: '25ch' },
      }}
      noValidate
      autoComplete="off"
    >
        <TextField
          error={error}
          id="standard-error-helper-text"
          label="Login"
          helperText={error ? helperMessage : ""}
          variant="standard"
          value={value}
          onChange={onChange}
        />
    </Box>
  );
}