import type {Metadata} from "next";
import {PageIntro} from "../../../components/studio/Editorial";
import MaterialLab from "../../../components/studio/MaterialLab";

const description="Compare seven architectural surfaces by texture and use.";
export const metadata:Metadata={title:"Material Laboratory",description,alternates:{canonical:"/materials"}};

export default function Materials(){
  return <div className="interior-page materials-page dark-band">
    <PageIntro label="Materials" description={description}>Material <em>laboratory.</em></PageIntro>
    <MaterialLab />
  </div>;
}
