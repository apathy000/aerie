async (page) => {
  await page.setViewportSize({width:1440,height:900});
  await page.goto("http://localhost:3000/");
  const order=[];
  for(let i=0;i<20;i++){
    await page.keyboard.press("Tab");
    order.push(await page.evaluate(() => document.activeElement?.getAttribute("aria-label") || document.activeElement?.textContent?.trim().slice(0,30)));
  }
  const paths=new Set();
  for(const route of ["/","/projects","/journal","/studio","/services","/materials","/process","/contact","/privacy","/projects/the-still-house","/journal/the-architecture-of-silence"]){
    await page.goto("http://localhost:3000"+route);
    const links=await page.locator('a[href^="/"]').evaluateAll(nodes=>nodes.map(node=>node.getAttribute("href").split("#")[0]));
    links.forEach(path=>paths.add(path));
  }
  const responses=await Promise.all([...paths].map(async path=>{
    const response=await page.request.get("http://localhost:3000"+path);
    return {path,status:response.status()};
  }));
  return {order,checkedLinks:paths.size,broken:responses.filter(item=>item.status>=400)};
}
