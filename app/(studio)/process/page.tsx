import type { Metadata } from "next";
import { PageIntro } from "../../../components/studio/Editorial";
import ProcessTimeline from "../../../components/studio/ProcessTimeline";

const description="Seven stages from the first conversation to a coordinated architectural proposal. Drawings shown here are concepts.";
export const metadata:Metadata={title:"Process",description,alternates:{canonical:"/process"}};

export default function ProcessPage(){
  return <div className="interior-page process-page" data-page-motion><PageIntro label="Process" description={description}>A drawing <em>takes form.</em></PageIntro><ProcessTimeline/></div>;
}
