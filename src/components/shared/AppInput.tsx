import TextField from '@mui/material/TextField'
import type { TextFieldProps } from '@mui/material/TextField'

export function AppInput(props: TextFieldProps) {
  return <TextField size="small" variant="outlined" {...props} />
}
