import React from "react";

import { Section, PageBanner } from "../";
import Intro from "./Intro";
import Skills from "./Skills";
import Qualification from "./Qualification";

const Index = () => {
  return (
    <>
      <PageBanner
        title="About Us"
        description="Our mission is to be your trusted partner on your journey to improved health and well-being. We are dedicated to helping you overcome challenges and achieve your fullest potential."
        path="About Us"
      />
      <Section>
        <Intro />
      </Section>
      <Section>
        <Qualification />
      </Section>
      <Section>
        <Skills />
      </Section>
    </>
  );
};

export default Index;
