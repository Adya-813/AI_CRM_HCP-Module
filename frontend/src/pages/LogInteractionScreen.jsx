
import React from "react";
import InteractionForm from "../components/InteractionForm";
import AIChatPanel from "../components/AIChatPanel";

const style = {
  display: "flex",
  height: "100vh"
};

export default function LogInteractionScreen(){
  return (
    <div style={style}>
      <div style={{flex:1, padding:20, borderRight:"1px solid #ccc"}}>
        <InteractionForm/>
      </div>
      <div style={{flex:1, padding:20}}>
        <AIChatPanel/>
      </div>
    </div>
  )
}
