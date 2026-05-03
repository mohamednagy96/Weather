import logo from "./logo.svg";
import "./App.css";
import { Container, Typography } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import axios from "axios";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';
// React
import "moment/min/locales"; 
moment.locale("ar");


// Material UI Components
const theme = createTheme({
  typography: {
    fontFamily: "IBM",
  },
});
function App() {
  const { t, i18n } = useTranslation();

  const [temp, setTemp] = useState({
    number: 0,
    description: "",
    min: 0,
    max: 0,
    city: "",
    icon: "",
  });
  let cancelAxios = null;

  const [locale, setLocale] = useState('ar');

  const [dateAndTime, setDateAndTime] = useState("");
  const direction = locale === 'ar' ? 'rtl' : 'ltr';
  const handleLanguageClick = () => {
    if (locale === 'ar') {
      setLocale('en');
      i18n.changeLanguage('en');
      moment.locale('en');
    } else {
      setLocale('ar');
      i18n.changeLanguage('ar');
      moment.locale('ar');
    }
    setDateAndTime( moment().format("dddd, MMMM D, YYYY, h:mm:ss a"));
  };

  useEffect(() => {
    i18n.changeLanguage('ar');
  }, []);

  useEffect(() => {
    setDateAndTime( moment().format("dddd, MMMM D, YYYY, h:mm:ss a"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?q=Cairo&appid=2489407ff7450e7dabc0a7e382c75605",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          }),
        },
      )
      .then((response) => {
        const responseTemp = Math.round(response.data.main.temp - 273.15);
        setTemp({
          number: responseTemp,
          description: response.data.weather[0].description,
          icon: response.data.weather[0].icon,
          min: response.data.main.temp_min,
          max: response.data.main.temp_max,
          humidity: response.data.main.humidity,
          wind: response.data.wind.speed,
          city: response.data.name,
          icon: response.data.weather[0].icon,
        });
      })
      .catch((error) => {
        console.log(error);
      });

    return () => {
      console.log("cancelAxios");
      cancelAxios();
    };
  }, []);

  return (
    
    <div className="App">
      <h1>{t("Welcome to React")}</h1>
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
              dir= {direction}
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
                  dir={direction}
                >
                  <Typography
                    variant="h2"
                    style={{ marginRight: "20px", fontWeight: "600" }}
                  >
                    {t("Cairo")}
                  </Typography>
                  <Typography variant="h5" style={{ marginRight: "20px" }}>
                    {dateAndTime}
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
                        {temp.number}°C
                      </Typography>
                      {console.log(  temp.icon)}

                    </div>
                    {/*temperature end */}

                    <Typography variant="h6">{t(temp.description)}</Typography>
                    {/* MIN & MAX */}

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <h5> {t("Minimum")} : {Math.round(temp.min - 273.15)} </h5>
                      <h5 style={{ margin: "0 5px" }}> | </h5>
                      <h5> {t("Maximum")} : {Math.round(temp.max - 273.15)} </h5>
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
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "end",
                marginTop: "20px",
              }}
              dir="rtl"
            >
              <Button style={{ color: "white" }} onClick={() => handleLanguageClick()}>{locale === 'en' ? 'Arabic' : 'الانجليزية'}</Button>
            </div>
          </div>
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
