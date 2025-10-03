import * as React from "react";
import { Box, Container } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Header, Footer } from "@/components/organisms";

const AuthTemplateContainer = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
}));

const MainContent = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "40px 20px",
}));

export interface AuthTemplateProps {
  children: React.ReactNode;
}

export default function AuthTemplate({ children }: AuthTemplateProps) {
  return (
    <AuthTemplateContainer>
      <Header />
      <MainContent>
        <Container maxWidth="sm">{children}</Container>
      </MainContent>
      <Footer />
    </AuthTemplateContainer>
  );
}
