import logo from "./logo.svg";
import "./App.css";
import { Container, Typography } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";

// Material UI Components
const theme = createTheme({
  typography: {
    fontFamily: "IBM",
  },
});
function App() {
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm">
          <div
            style={{
              height: "100vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            {/* Card */}
            <div
              dir="rtl"
              style={{
                width: "100%",
                backgroundColor: "rgb(28 52 91 / 36%)",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0 0 10px 0 rgba(0, 0, 0, 0.5)",
              }}
            >
              {/* Content */}
              <div>
                {/* CIty & Time */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    justifyContent: "start",
                  }}
                  dir="rtl"
                >
                  <Typography variant="h2" style={{ marginRight: "20px" , fontWeight: "600" }}>
                    الرياض
                  </Typography>
                  <Typography variant="h5" style={{ marginRight: "20px" }}>
                    الاتثنين 27-4-2024
                  </Typography>
                </div>
                {/* City & Time End */}

                <hr />

                {/* Container of degree and description and cloud */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-around",
                  }}
                >
                  {/* Degree and Description */}
                  <div>
                    {/* temperature */}
                    <div>
                      <Typography variant="h1" style={{ textAlign: "right" }}>
                        20°C
                      </Typography>
                      {/* TODO : TEMP IMAGE */}
                    </div>
                    {/*temperature end */}

                    <Typography variant="h6">Broken Clouds</Typography>
                    {/* MIN & MAX */}

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <h5> الصغري : ٣٤</h5>
                      <h5 style={{ margin: "0 5px" }}> | </h5>
                      <h5> الكبري : ٣٤</h5>
                    </div>
                  </div>
                  {/* Degree and Description End */}

                  <CloudIcon style={{ fontSize: "200px" }} />
                </div>
              </div>
              {/* Content End */}
            </div>
            {/* ----- Card End ----- */}

            {/* Translation Container */}
            <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "end" , marginTop: "20px" }} dir="rtl">
                <Button style={{ color: "white" }}>English</Button>
            </div>

          </div>

        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
