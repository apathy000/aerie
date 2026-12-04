import { randomUUID } from "node:crypto";
import { mkdir, writeFile, rename, unlink } from "node:fs/promises";
import { join, resolve } from "node:path";
import { validateConsultation } from "../../../lib/consultation";
import { materialSamples } from "../../../lib/exhibition";
import { validateInquiry } from "../../../lib/inquiries";

export const runtime = "nodejs";

const MAX_BYTES = 20_000;

async function readInquiry(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode()) as unknown;
      size += value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        throw new RangeError();
      }
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const requestOrigin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  // Next's internal hostname can differ from the host the browser used.
  const host = request.headers.get("host") || requestUrl.host;
  const allowedOrigin = process.env.SITE_URL
    ? new URL(process.env.SITE_URL).origin
    : `${requestUrl.protocol}//${host.toLowerCase()}`;
  if (requestOrigin && requestOrigin !== allowedOrigin) {
    return Response.json({ message: "Submit the inquiry from the studio website." }, { status: 403 });
  }
  const mediaType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (mediaType !== "application/json") {
    return Response.json({ message: "The inquiry must use JSON." }, { status: 415 });
  }

  let input: unknown;
  try {
    input = await readInquiry(request);
  } catch (error) {
    return error instanceof RangeError
      ? Response.json({ message: "This inquiry is too large." }, { status: 413 })
      : Response.json({ message: "The inquiry could not be read." }, { status: 400 });
  }

  const { inquiry, errors } = validateInquiry(input);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });
  if (typeof input === "object" && input && "website" in input && input.website) {
    return Response.json({ message: "The inquiry could not be accepted." }, { status: 400 });
  }

  const consultationInput=typeof input==="object"&&input!==null&&"consultation" in input?input.consultation:undefined;
  const consultation=validateConsultation(consultationInput,materialSamples.map(item=>item.id));
  if(consultationInput!==undefined&&(!consultation||!inquiry.location||!inquiry.budget)){
    return Response.json({message:"Complete the project preferences, location and budget."},{status:422});
  }
  const id = randomUUID();
  const record={id,receivedAt:new Date().toISOString(),...inquiry,...(consultation&&{consultation})};
  const webhook=process.env.INQUIRY_WEBHOOK_URL;
  if(webhook){
    try {
      const endpoint=new URL(webhook);
      if(endpoint.protocol!=="https:")throw new Error("HTTPS required");
      const token=process.env.INQUIRY_WEBHOOK_TOKEN;
      const response=await fetch(endpoint,{method:"POST",redirect:"error",
        headers:{"Content-Type":"application/json",...(token&&{Authorization:`Bearer ${token}`})},
        body:JSON.stringify(record),signal:AbortSignal.timeout(8000)});
      if(!response.ok)throw new Error("Receiver did not accept the inquiry");
      return Response.json({id},{status:201});
    } catch {
      return Response.json({message:"The inquiry receiver is unavailable. Please try again shortly."},{status:503});
    }
  }
  if(process.env.VERCEL)return Response.json({message:"Online inquiries are unavailable until a form receiver is configured."},{status:503});
  const directory = resolve(process.env.INQUIRY_DATA_DIR || ".data/inquiries");
  const pending = join(directory, `.${id}.tmp`);
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(pending, JSON.stringify(record, null, 2) + "\n", { flag: "wx", mode: 0o600 });
    await rename(pending, join(directory, `${id}.json`));
    return Response.json({ id }, { status: 201 });
  } catch {
    await unlink(pending).catch(() => {});
    console.error("AERIE could not write to its inquiry inbox.");
    return Response.json({ message: "Your inquiry could not be saved. Please try again shortly." }, { status: 503 });
  }
}
