"use client";

import { useState } from "react";
import { BookingButton } from "./BookingButton";

type Service = {
  tab: string;
  title: string;
  details: string;
  options: { duration: string; price: string }[];
};

const services: Service[] = [
  {
    tab: "Hydrogen Therapy",
    title: "Molecular Hydrogen Therapy",
    details: "Standalone session",
    options: [
      { duration: "45 min", price: "₹999" },
      { duration: "60 min", price: "₹1,299" },
    ],
  },
  {
    tab: "Reflexology + Hydrogen",
    title: "Foot Reflexology + Molecular Hydrogen Therapy",
    details: "Both at the same time: the guest inhales hydrogen during the reflexology session",
    options: [
      { duration: "45 min", price: "₹2,000" },
      { duration: "60 min", price: "₹2,500" },
    ],
  },
  {
    tab: "Wellness Screening",
    title: "Intelligent Wellness Screening",
    details: "Quick wellness screening per guest",
    options: [{ duration: "5–10 min", price: "₹250" }],
  },
];

export function SessionPricingTable() {
  const [serviceIndex, setServiceIndex] = useState(0);
  const [optionIndex, setOptionIndex] = useState(0);

  const service = services[serviceIndex];
  const option = service.options[optionIndex] ?? service.options[0];

  const pickService = (index: number) => {
    setServiceIndex(index);
    setOptionIndex(0);
  };

  return (
    <div className="spx">
      <div className="spx-tabs" role="tablist" aria-label="Sessions">
        {services.map((item, index) => (
          <button
            key={item.tab}
            type="button"
            role="tab"
            aria-selected={index === serviceIndex}
            className={`spx-tab${index === serviceIndex ? " is-active" : ""}`}
            onClick={() => pickService(index)}
          >
            {item.tab}
          </button>
        ))}
      </div>

      <div className="spx-panel" role="tabpanel" key={service.title}>
        <div className="spx-info">
          <h3 className="spx-title">{service.title}</h3>
          <p className="spx-details">{service.details}</p>

          <div className="spx-durations" role="radiogroup" aria-label="Duration">
            {service.options.map((item, index) => (
              <button
                key={item.duration}
                type="button"
                role="radio"
                aria-checked={index === optionIndex}
                className={`spx-chip${index === optionIndex ? " is-active" : ""}`}
                onClick={() => setOptionIndex(index)}
              >
                {item.duration}
              </button>
            ))}
          </div>
        </div>

        <div className="spx-price-box">
          <span className="spx-price-label">Price per session</span>
          <span className="spx-price">{option.price}</span>
          <span className="spx-price-duration">{option.duration}</span>
          <BookingButton className="spx-add">Add to booking</BookingButton>
        </div>
      </div>
    </div>
  );
}
