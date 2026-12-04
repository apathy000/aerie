import type {Metadata} from "next";
import {PageIntro} from "../../../components/studio/Editorial";
import MaterialLab from "../../../components/studio/MaterialLab";

const description="Seven architectural surfaces, with texture previews, characteristics and suggested applications.";
export const metadata:Metadata={title:"Material Laboratory",description,alternates:{canonical:"/materials"}};

export default function Materials(){
  return <div className="dark-band">
    <PageIntro label="Materials / 01" description={description}>Material <em>laboratory.</em></PageIntro>
    <MaterialLab />
  </div>;
}
