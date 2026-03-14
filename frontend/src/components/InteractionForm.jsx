
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setInteraction } from "../redux/interactionSlice";

export default function InteractionForm() {
  const interaction = useSelector((state) => state.interaction);
  const dispatch = useDispatch();

  const handleChange = (field) => (e) => {
    const value = e.target.value;

    if (field === "materials_shared") {
      const materials = value
        .split(",")
        .map((m) => m.trim())
        .filter(Boolean);
      dispatch(setInteraction({ materials_shared: materials }));
    } else {
      dispatch(setInteraction({ [field]: value }));
    }
  };

  return (
    <div>
      <h2>Interaction Details</h2>

      <input
        value={interaction.hcp_name}
        placeholder="HCP Name"
        onChange={handleChange("hcp_name")}
      />
      <br />
      <br />

      <input
        value={interaction.date}
        placeholder="Date"
        onChange={handleChange("date")}
      />
      <br />
      <br />

      <input
        value={interaction.sentiment}
        placeholder="Sentiment"
        onChange={handleChange("sentiment")}
      />
      <br />
      <br />

      <textarea
        value={interaction.materials_shared.join(", ")}
        placeholder="Materials Shared"
        onChange={handleChange("materials_shared")}
      />
    </div>
  );
}
