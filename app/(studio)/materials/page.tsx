import type {Metadata} from "next";
import {PageIntro} from "../../../components/studio/Editorial";
import MaterialLab from "../../../components/studio/MaterialLab";
import { materialSamples } from "../../../lib/exhibition";

const description="Compare seven architectural surfaces by texture and use.";
export const metadata:Metadata={title:"Material Laboratory",description,alternates:{canonical:"/materials"}};

export default async function Materials({ searchParams }: { searchParams: Promise<{ sample?: string | string[] }> }){
  const { sample } = await searchParams;
  const initialIndex = Math.max(0, materialSamples.findIndex(item => item.id === sample));
  return <div className="interior-page materials-page dark-band" data-page-motion>
    <PageIntro label="Materials" description={description}>Material <em>laboratory.</em></PageIntro>
    <MaterialLab key={initialIndex} initialIndex={initialIndex} />
  </div>;
}
