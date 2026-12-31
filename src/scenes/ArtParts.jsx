import React from 'react';
import {ART,ART_STROKE} from '../data/artStyle';

// Shared moving pieces. A `data-part` name is what reactions.js animates.
export const Eye=({x,y,r=4})=><g className="art-eye" stroke="none"><circle cx={x} cy={y} r={r} fill={ART.ink}/><circle cx={x+1} cy={y-1} r={r*.32} fill={ART.paper}/></g>;
export const Part=({name,children,...props})=><g data-part={name} {...props}>{children}</g>;

// An open mouth, hidden until its owner calls. x/y is the middle of the upper lip.
export const Mouth=({x,y,w=9,h=11})=><g data-part="mouth" opacity="0" strokeWidth={ART_STROKE.detail}>
  <path d={`M${x-w} ${y}Q${x} ${y-3} ${x+w} ${y}Q${x+w*.9} ${y+h} ${x} ${y+h}Q${x-w*.9} ${y+h} ${x-w} ${y}Z`} fill={ART.coralShade} stroke={ART.ink}/>
  <path d={`M${x-w*.6} ${y+h*.8}Q${x} ${y+h*.35} ${x+w*.6} ${y+h*.8}Q${x} ${y+h*1.1} ${x-w*.6} ${y+h*.8}Z`} fill={ART.pink} stroke="none"/>
</g>;
