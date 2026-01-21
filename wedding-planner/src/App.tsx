import "./App.css";
import {
  Button,
  createTheme,
  FormControlLabel,
  FormGroup,
  Switch,
  ThemeProvider,
} from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#8e7cc3",
    },
    secondary: {
      main: "#7d9682",
    },
    error: {
      main: "#f44336",
    },
  },
});

function App() {
  const data = {
    she: "Izabela",
    he: "Marcin",
    weddingDate: "24 WRZEŚNIA 2027",
    description:
      "Będzie nam niezmiernie miło gościć Was w tym wyjątkowym dla nas dniu. Wasza obecność sprawi, że nasza uroczystość będzie jeszcze piękniejsza.",
    checkboxes: ["wegetariańskie", "wegańskie", "bezglutenowe"],
  };

  return (
    <>
      <ThemeProvider theme={theme}>
        <form>
          <header>
            <h1>
              {data.she} <span className="special-char">&</span> {data.he}
            </h1>
            <h2>{data.weddingDate}</h2>
          </header>
          <main>
            {data.description} <br />
            <FormGroup>
              {data.checkboxes.map((label) => (
                <FormControlLabel
                  key={label}
                  control={<Switch />}
                  label={label}
                />
              ))}
            </FormGroup>
            <Button variant="contained">Wyślij potwierdzenie</Button>
          </main>
        </form>
      </ThemeProvider>
    </>
  );
}

export default App;
