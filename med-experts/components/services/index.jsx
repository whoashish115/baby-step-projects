import React from "react";

import { Section, PageBanner } from "../";
import UpSide from "./UpSide";
import DownSide from "./DownSide";

const Index = () => {
  return (
    <div>
      <PageBanner
        title="Our Services"
        description="From injury rehabilitation and pain management to sports performance enhancement and preventive care, our experienced team offers personalized treatment plans to help you regain mobility, reduce discomfort, and improve your overall well-being. "
        path="Services"
      />
      <Section>
        <UpSide />
        <DownSide />
      </Section>
    </div>
  );
};

export default Index;
