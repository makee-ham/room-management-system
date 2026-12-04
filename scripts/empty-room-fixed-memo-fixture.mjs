// Shared by existing room/task detail scenarios that do not exercise memo editing.
export function emptyRoomFixedMemoFixture(route, api) {
  const request=route.request(), url=request.url();
  if(request.method()!=='GET'||!url.startsWith(api+'/v1/rooms/'))return null;
  const tail=url.slice((api+'/v1/rooms/').length);
  const match=/^([^/?]+)\/fixed-memo$/.exec(tail);
  if(!match)return null;
  return route.fulfill({json:{fixedMemo:{roomId:decodeURIComponent(match[1]),version:0,memo:null,updatedAt:null}},headers:{'Cache-Control':'no-store'}});
}
