import React from "react";
import Seo from "../components/customs/Seo";
import { Appointment as AppointmentComponent } from "../components";

const Appointment = () => {
  return (
    <Seo title="Appointment" description="">
      <AppointmentComponent />
    </Seo>
  );
};

export default Appointment;
