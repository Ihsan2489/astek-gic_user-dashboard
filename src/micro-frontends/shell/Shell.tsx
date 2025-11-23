import React from "react";
import { Layout, Typography } from "antd";
import { RouterView } from "./RouterView";
import "../../styles/layout.scss";

const { Header, Content } = Layout;

export const Shell: React.FC = () => {
  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <Typography.Title level={3} className="app-title">
          User Dashboard (Micro Frontend Simulation)
        </Typography.Title>
      </Header>
      <Content className="app-content">
        <RouterView />
      </Content>
    </Layout>
  );
};