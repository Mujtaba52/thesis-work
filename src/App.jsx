import { useState } from "react";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import { ChatBotOne } from "./bots/chatBotOne/ChatBot";
import { ChatBotTwo } from "./bots/chatBotTwo/ChatBot";
import {ChatBotThree} from "./bots/chatBotThree/ChatBot";
import {ChatBotFour} from "./bots/chatBotFour/ChatBot";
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
        bgcolor: "#f7f7f7",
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
          <Tab label="None" {...a11yProps(0)} />
          <Tab label="Bot 1" {...a11yProps(1)} />
          <Tab label="Bot 2" {...a11yProps(2)} />
          <Tab label="Bot 3" {...a11yProps(3)} />
          <Tab label="Bot 4" {...a11yProps(4)} />
        </Tabs>
      </Box>

      <CustomTabPanel value={value} index={0}>
      </CustomTabPanel>

      <CustomTabPanel value={value} index={1}>
        <ChatBotOne />
      </CustomTabPanel>

      <CustomTabPanel value={value} index={2}>
        <ChatBotTwo />
      </CustomTabPanel>

      <CustomTabPanel value={value} index={3}>
       <ChatBotThree />
      </CustomTabPanel>

      <CustomTabPanel value={value} index={4}>
         <ChatBotFour />
      </CustomTabPanel>
    </Box>
  );
}
