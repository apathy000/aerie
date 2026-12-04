"use client";

import {useEffect} from "react";

function openStandardForm(){
  const form=document.getElementById("standard-form");
  if(form instanceof HTMLDetailsElement) form.open=true;
}

export default function StandardFormLink(){
  useEffect(()=>{
    if(location.hash==="#standard-form") openStandardForm();
    const onHashChange=()=>{if(location.hash==="#standard-form") openStandardForm();};
    window.addEventListener("hashchange",onHashChange);
    return ()=>window.removeEventListener("hashchange",onHashChange);
  },[]);
  return <a className="text-link" href="#standard-form" onClick={openStandardForm}>Use the standard contact form</a>;
}
