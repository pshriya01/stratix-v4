import * as React from "react";
import type { AppProps } from "next/app";
import Head from "next/head";
import { CacheProvider, EmotionCache } from "@emotion/react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import createEmotionCache from "../createEmotionCache";
import theme from "../theme/theme";
import "../styles/globals.css";

const clientSideEmotionCache = createEmotionCache();

type MyAppProps = AppProps & { emotionCache?: EmotionCache };

export default function MyApp(props: MyAppProps) {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;
  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <meta
          name="viewport"
          content="initial-scale=1, width=device-width, user-scalable=no"
        />
        <style jsx global>{`
          html,
          body {
            overscroll-behavior: none;
            overscroll-behavior-y: none;
            -webkit-overflow-scrolling: touch;
            touch-action: pan-y;
          }
          body {
            margin: 0;
            padding: 0;
            padding-top: 80px;
          }
          * {
            overscroll-behavior: none;
            overscroll-behavior-y: none;
          }
        `}</style>
      </Head>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </CacheProvider>
  );
}
