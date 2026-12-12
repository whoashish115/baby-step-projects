import React from "react";
import Head from "next/head";
import { seo } from "@/data/global";
import Preloader from "./Preloader";

const Seo = (props) => {
  const { title, children } = props;

  return (
    <>
      <Head>
        <title>{seo.title}</title>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="msapplication-TileColor" content="#1d2a35" />
        <meta name="theme-color" content="#6365f1"></meta>
      </Head>
        <Preloader />
      <main>
        {children}
      </main>
    </>
  );
};

export default Seo;
