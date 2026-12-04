import type {Metadata} from "next";
import {PageIntro} from "../../../../../components/studio/Editorial";
import ModelInspector from "../../../../../components/studio/ModelInspector";

const description="Inspect the original Aether House from different perspectives, floors and lighting conditions.";
export const metadata:Metadata={title:"Aether House Model Laboratory",description,alternates:{canonical:"/projects/aether-house/model"}};
export default function ModelPage(){
  return <div className="dark-band">
    <PageIntro label="Aether House / Manual study" description={description}>Inside the <em>model.</em></PageIntro>
    <ModelInspector/>
  </div>;
}
