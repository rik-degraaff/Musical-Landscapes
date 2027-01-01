const EDGE=8,GAP=10,TAIL=18,CORNER_BUTTONS=64;
const clamp=(value,low,high)=>Math.max(low,Math.min(high,value));

/**
 * Where an object's name fits beside it: above, below, or at a side.
 * It never covers the sun or moon, whose tap must keep changing the landscape,
 * and it leaves the corners to the help, sound and settings buttons.
 */
export function bubblePlace(target,{width,height},screen,sky) {
  const middle={x:target.left+target.width/2,y:target.top+target.height/2};
  const margin=top=>top<CORNER_BUTTONS?CORNER_BUTTONS*2:EDGE;
  const upright=(side,top)=>{
    const space=margin(top),left=clamp(middle.x-width/2,space,screen.width-space-width);
    return {side,top,left,tail:clamp(middle.x-left,TAIL,width-TAIL)};
  };
  const beside=(side,left)=>{
    const top=clamp(middle.y-height/2,EDGE,screen.height-EDGE-height);
    return {side,top,left,tail:clamp(middle.y-top,TAIL,height-TAIL)};
  };
  const fits=({top,left})=>top>=EDGE&&top+height<=screen.height-EDGE&&left>=margin(top)&&left+width<=screen.width-margin(top);
  const coversSky=({top,left})=>Boolean(sky)&&left<sky.right+EDGE&&left+width>sky.left-EDGE&&top<sky.bottom+EDGE&&top+height>sky.top-EDGE;
  const places=[upright('above',target.top-height-GAP),upright('below',target.bottom+GAP),beside('left',target.left-width-GAP),beside('right',target.right+GAP)].filter(fits);
  return places.find(place=>!coversSky(place))??places[0]??upright('over',EDGE);
}
