import { useParams } from "react-router-dom";

import "./Services.scss";

const serviceNames: Record<string, string> = {
  "national-park-safaris": "National Park Safaris",
  "river-boat-safari": "River Boat Safari",
  "whale-watching": "Whale Watching",
  "water-sports": "Water Sports",
};

export default function Services() {
  const { serviceType } = useParams();

  const serviceName =
    serviceNames[serviceType ?? ""] ??
    "Services";

  return (
    <div className="services-page">

      <div className="services-header">
        <span>TOURS / SERVICES</span>

        <h1>{serviceName}</h1>

        <p>
          Manage {serviceName.toLowerCase()} bookings
          and service details.
        </p>
      </div>

    </div>
  );
}