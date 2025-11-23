import React from "react";
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";
import { Shell } from "./micro-frontends/shell/Shell";
import { UserProvider } from "./shared/communication/UserContext";
import "./styles/layout.scss";

const App: React.FC = () => (
  <ConfigProvider>
    <BrowserRouter>
      <UserProvider>
        <Shell />
      </UserProvider>
    </BrowserRouter>
  </ConfigProvider>
);

export default App;