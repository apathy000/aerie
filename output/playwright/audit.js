async (page) => {
  const routes = [
    "/", "/studio", "/projects", "/services", "/materials", "/process", "/journal", "/contact", "/privacy", "/this-page-does-not-exist",
    "/projects/the-still-house", "/projects/monolith-residence", "/projects/casa-forma", "/projects/horizon-retreat", "/projects/olive-house", "/projects/the-glass-pavilion", "/projects/terra-residence", "/projects/stillwater-interior", "/projects/courtyard-house", "/projects/aether-house/details",
    "/journal/the-architecture-of-silence", "/journal/designing-with-natural-light", "/journal/the-beauty-of-concrete", "/journal/minimalism-and-human-experience", "/journal/architecture-in-harmony-with-nature", "/journal/the-future-of-sustainable-living", "/journal/designing-with-the-land", "/journal/the-patina-of-materials",
  ];
  const config = new URL(page.url()).searchParams;
  const batch = Number(config.get("batch") || 0);
  const phase = config.get("phase") || "before";
  const issues = [];
  let shots = 0;
  for (const route of routes.slice(batch * 4, batch * 4 + 4)) {
    for (const width of [1440, 1280, 1024, 768, 390, 360]) {
      const height = width === 390 ? 844 : width === 360 ? 740 : width === 1280 ? 720 : width === 1024 ? 768 : 900;
      await page.setViewportSize({width, height});
      const errors = [];
      const onError = error => errors.push(String(error.message || error));
      const onConsole = message => { if (message.type() === "error") errors.push(message.text()); };
      page.on("pageerror", onError);
      page.on("console", onConsole);
      const response = await page.goto("http://localhost:3000" + route, {waitUntil:"domcontentloaded"});
      await page.evaluate(async () => {
        const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
        for (let y = 0; y < document.documentElement.scrollHeight; y += Math.max(260, innerHeight * .8)) {
          window.scrollTo(0, y);
          await pause(80);
        }
        window.scrollTo(0, 0);
        await pause(180);
      });
      const data = await page.evaluate(() => {
        const root = document.documentElement;
        const tiny = [...document.querySelectorAll("a,button,summary")].filter(el => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          return s.visibility !== "hidden" && s.display !== "none" && r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44);
        }).slice(0, 12).map(el => ({text:(el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 45), w:Math.round(el.getBoundingClientRect().width), h:Math.round(el.getBoundingClientRect().height)}));
        const wrapped = [...document.querySelectorAll(".eyebrow")].filter(el => {
          const range=document.createRange(); range.selectNodeContents(el);
          const lines=[...range.getClientRects()].filter(rect => rect.width>0).map(rect => Math.round(rect.top));
          return new Set(lines).size>1;
        }).slice(0, 8).map(el => el.textContent.trim().slice(0, 75));
        const brokenImages = [...document.images].filter(el => el.complete && el.naturalWidth === 0).map(el => el.getAttribute("src"));
        const blocks=[...document.querySelectorAll("h1,h2,h3,p,summary,button")].filter(el => {
          const rect=el.getBoundingClientRect();
          return rect.width>0 && rect.height>0 && getComputedStyle(el).visibility!=="hidden";
        });
        const overlaps=[];
        for(let i=0;i<blocks.length;i++) for(let j=i+1;j<blocks.length;j++) {
          const a=blocks[i],b=blocks[j];
          if(a.contains(b)||b.contains(a)) continue;
          const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();
          if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>3 && Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>3){
            overlaps.push([a.textContent.trim().slice(0,28),b.textContent.trim().slice(0,28)]);
            if(overlaps.length>=5) break;
          }
        }
        return {overflow:Math.round(root.scrollWidth-root.clientWidth), h1:document.querySelectorAll("h1").length, tiny, wrapped, brokenImages, overlaps};
      });
      const name = route === "/" ? "home" : route.slice(1).replaceAll("/", "--");
      await page.screenshot({path:`output/playwright/${phase}/${name}-${width}.png`,fullPage:true,animations:"disabled"});
      shots++;
      if (data.overflow > 1 || data.h1 !== 1 || data.wrapped.length || data.brokenImages.length || data.overlaps.length || errors.some(error=>!route.includes("does-not-exist")) || data.tiny.length || response?.status() !== (route.includes("does-not-exist") ? 404 : 200)) {
        issues.push({route,width,status:response?.status(),...data,errors:[...new Set(errors)].slice(0,3)});
      }
      page.off("pageerror", onError);
      page.off("console", onConsole);
    }
  }
  const summary = [...new Set(issues.map(x => x.route))].map(route => {
    const rows = issues.filter(x => x.route === route);
    return {
      route,
      widths: rows.map(x => x.width),
      status: [...new Set(rows.map(x => x.status))],
      overflow: Math.max(...rows.map(x => x.overflow)),
      h1: [...new Set(rows.map(x => x.h1))],
      wrapped: [...new Set(rows.flatMap(x => x.wrapped))],
      tiny: [...new Set(rows.flatMap(x => x.tiny.map(y => y.text)))],
      brokenImages: [...new Set(rows.flatMap(x => x.brokenImages))],
      overlaps: [...new Set(rows.flatMap(x => x.overlaps.map(y => y.join(" / "))))],
      errors: [...new Set(rows.flatMap(x => x.errors))],
    };
  });
  return {phase,batch,shots,summary};
}
