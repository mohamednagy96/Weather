import logo from './logo.svg';
import './App.css';
import { Typography } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    fontFamily: 'IBM',
  },
});
function App() {
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Typography variant="h1" component="h2">
          السلام عليكم
        </Typography>
    </ThemeProvider>
    </div>
  );
}

export default App;
