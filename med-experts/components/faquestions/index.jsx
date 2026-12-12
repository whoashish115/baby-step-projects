import React from "react";

import { Section, PageBanner } from "../";
import UpSide from "./UpSide";
import DownSide from "./DownSide";

const FAQuestions = () => {
  return (
    <>
      <PageBanner
        title="FAQs"
        description="Discover quick answers to your most pressing questions about our physiotherapy services. From appointment scheduling to treatment expectations, we've got you covered with essential information."
        path="FAQs"
      />
      <Section>
        <UpSide />
        <DownSide />
      </Section>
    </>
  );
};

export default FAQuestions;
