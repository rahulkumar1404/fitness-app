import { Box, Button, Typography } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router";
import { logout as clearAuth, setCredentials } from "./store/authSlice";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetail";

const ActivitiesPage = () => {
  return (
    <Box sx={{ p: 2, border: "1px dashed grey" }}>
      <ActivityForm onActivityAdded={() => window.location.reload()} />
      <ActivityList />
    </Box>
  );
};

function App() {
  const { token, tokenData, logIn, logOut } = useContext(AuthContext);
  const dispatch = useDispatch();
  const authToken = useSelector((state) => state.auth.token);
  const [manualLogout, setManualLogout] = useState(false);

  useEffect(() => {
    if (manualLogout) return;

    if (token) {
      const userId = tokenData?.sub || null;
      dispatch(setCredentials({ token, user: tokenData, userId }));
    } else {
      dispatch(clearAuth());
    }
  }, [token, tokenData, manualLogout, dispatch]);

  const handleLogin = () => {
    setManualLogout(false);
    logIn();
  };
const handleLogout = async () => {
  setManualLogout(true);
  dispatch(clearAuth());
  try {
    await logOut();
  } catch (e) {
    console.error("Logout failed:", e);
  }
};

  return (
    <Router>
      {!token ? (
        <Box
          sx={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" gutterBottom>
            Welcome to the Fitness Tracker App
          </Typography>
          <Typography variant="subtitle1" sx={{ mb: 4 }}>
            Please log in to track your fitness activities and get AI-powered recommendations.
          </Typography>
          <Button variant="contained" color="primary" onClick={() => handleLogin()}>
            Log In
          </Button>
        </Box>
      ) : (
        <Box sx={{ p: 2 }}>
          <Button variant="outlined" color="secondary" onClick={handleLogout} sx={{ mb: 2 }}>
            Log Out
          </Button>

          <Routes>
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/activities/:id" element={<ActivityDetail />} />
            <Route path="/" element={<Navigate to="/activities" replace />} />
          </Routes>
        </Box>
      )}
    </Router>
  );
}

export default App;