import { useState } from "react";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";

// --- A11y helpers from MUI docs ---
function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function App() {
  const [value, setValue] = useState(0);

  const handleChange = (_event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        p: 4,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        Support Bots
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs value={value} onChange={handleChange} aria-label="bots tabs">
          <Tab label="Bot 1" {...a11yProps(0)} />
          <Tab label="Bot 2" {...a11yProps(1)} />
          <Tab label="Bot 3" {...a11yProps(2)} />
          <Tab label="Bot 4" {...a11yProps(3)} />
        </Tabs>
      </Box>

      <CustomTabPanel value={value} index={0}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Bot 1
        </Typography>
        <Divider sx={{ mb: 2 }} />
        {/* Put Bot 1 content here (e.g., a chat UI or settings) */}
        <Typography>Welcome to Bot 1. Add your components here.</Typography>
      </CustomTabPanel>

      <CustomTabPanel value={value} index={1}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Bot 2
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Typography>This is Bot 2’s panel.</Typography>
      </CustomTabPanel>

      <CustomTabPanel value={value} index={2}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Bot 3
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Typography>This is Bot 3’s panel.</Typography>
      </CustomTabPanel>

      <CustomTabPanel value={value} index={3}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Bot 4
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Typography>This is Bot 4’s panel.</Typography>
      </CustomTabPanel>
    </Box>
  );
}
