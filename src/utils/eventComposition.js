
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));

// Open ground between the two regular scene objects. Water scenes move the spot
// to a bank, or draw an ice floe below the object.
const FRONT={
  farm:{x:.5}, 'late-night':{x:.44},
  pond:{x:.645,y:.642,tier:.86},
  'jungle-river':{x:.57}, 'jungle-waterfall':{x:.505,y:.975}, 'jungle-night':{x:.58},
  'jungle-moonlit':{x:.575}, 'jungle-dawn':{x:.575},
  'arctic-coast':{x:.5,floe:true}, 'arctic-aurora':{x:.5,floe:true}, 'arctic-dawn':{x:.565},
  'arctic-valley':{x:.5}, 'arctic-twilight':{x:.49},
};
// When celebrations overlap, the second object stands farther back on the hill.
const BACK={x:.36,y:.585,tier:.78};
export const EVENT_SLOTS=2;

export function eventSpot(scene,slot=0) {
  return slot?BACK:{x:.47,y:.93,tier:.98,...FRONT[scene]};
}

export function eventObjectGeometry(scene,slot,{width,height}) {
  const {x,y,tier,floe=false}=eventSpot(scene,slot);
  const basis=Math.min(width*.13,height*.22);
  const w=clamp(basis*tier,44/.875,144*tier),h=w*.875;
  return {
    x:clamp(width*x,w/2+4,width-w/2-4),
    // Every drawing stands on y=128 of its 140-unit canvas.
    y:clamp(height*y+(70-128)/140*h,h/2+4,height-h/2-4),
    width:w,height:h,floe,
  };
}

/** Where a firework opens: high enough to clear the hills in every world. */
export function burstPoint({width,height},turn) {
  const [x,y]=[[.4,.2],[.6,.17],[.3,.25],[.52,.15],[.66,.24]][turn%5];
  return {x:width*x,y:Math.max(38,height*y),radius:clamp(Math.min(width*.13,height*.25),34,210)};
}

