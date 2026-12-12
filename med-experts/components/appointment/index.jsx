import React from "react";

import { Section, PageBanner } from "../";
import DownLeftSide from "./DownLeftSide";
import DownRightSide from "./DownRightSide";

const Index = () => {
  return (
    <div>
      <PageBanner
        title="Appointment"
        description="Scheduling your appointment at Our Clinic is a straightforward and convenient process. Our user-friendly online booking system allows you to choose a date and time that suits your schedule. Alternatively, you can reach out to our friendly staff who are ready to assist you in securing a convenient slot for your physiotherapy session."
        path="Appointment"
      />
      <Section>
        <div className="flex flex-wrap">
          <DownLeftSide />
          <DownRightSide />
        </div>
      </Section>
    </div>
  );
};

export default Index;
