import React from "react";

import { Section, PageBanner } from "../";
import DownLeftSide from "./DownLeftSide";
import DownRightSide from "./DownRightSide";
import UpSide from "./UpSide";

const Index = () => {
  return (
    <>
      <PageBanner
        title="Contact Us"
        description="We're here to address your inquiries and assist with your physiotherapy needs. Reach out to us via phone or email, and our dedicated team will promptly attend to your questions and appointment requests."
        path="contact us"
      />
      <Section>
        <UpSide />
        <div className="flex flex-wrap py-6 md:pt-20 md:pb-10">
          <DownLeftSide />
          <DownRightSide />
        </div>
      </Section>
    </>
  );
};

export default Index;
