import * as React from "react";
import Head from "next/head";
import { Container, Box, Typography } from "@mui/material";
import {
  Button,
  Input,
  Logo,
  StatsCard,
  Stepper,
  Header,
  Footer,
  InfluencerCard,
  AuthTemplate,
} from "@/components";

export default function TestNewStructure() {
  return (
    <>
      <Head>
        <title>Test New Structure - Social Stratix</title>
      </Head>

      <AuthTemplate>
        <Box sx={{ textAlign: "center", py: 4 }}>
          <Typography variant="h3" sx={{ mb: 4 }}>
            Testing New Component Structure
          </Typography>

          <Box sx={{ mb: 4 }}>
            <Logo size="large" />
          </Box>

          <Box
            sx={{ mb: 4, display: "flex", gap: 2, justifyContent: "center" }}
          >
            <Button label="Primary Button" />
            <Button label="Secondary Button" variant="outlined" />
          </Box>

          <Box sx={{ mb: 4, maxWidth: 400, mx: "auto" }}>
            <Input label="Test Input" placeholder="Enter text here" />
          </Box>

          <Box
            sx={{ mb: 4, display: "flex", gap: 2, justifyContent: "center" }}
          >
            <StatsCard
              title="Total Users"
              value="1,234"
              borderColor="#783C91"
            />
            <StatsCard
              title="Active Campaigns"
              value="56"
              borderColor="#DB9400"
            />
          </Box>

          <Box sx={{ mb: 4, maxWidth: 400, mx: "auto" }}>
            <Stepper currentStep={2} totalSteps={5} label="Progress 2/5" />
          </Box>

          <Box sx={{ mb: 4, display: "flex", justifyContent: "center" }}>
            <InfluencerCard
              id="1"
              name="Test Influencer"
              profileImage="https://via.placeholder.com/56"
              coverImage="https://via.placeholder.com/360x272"
              tags="Fashion, Lifestyle"
              socialMedia={[
                { platform: "instagram", followers: "125K" },
                { platform: "youtube", followers: "45K" },
              ]}
              isTopCreator={true}
              rating={4.8}
            />
          </Box>

          <Typography variant="body1" color="text.secondary">
            All components are working with the new structure! 🎉
          </Typography>
        </Box>
      </AuthTemplate>
    </>
  );
}
