import React,{useEffect,useRef} from 'react';
import {t} from '../i18n/index.js';
import {Heart,X} from 'lucide-react';
import './parent-guide.css';
import './caregiver.css';

export function CaregiverDialog({title,onClose,children,footer,confirm=false,returnFocus,className='',kicker=t('For caregivers'),closeLabel=t('Close caregiver dialog'),dismissOutside=false}) {
  const dialog=useRef(null);
  const opened=useRef(0);
  const pressedOutside=useRef(false);
  // The backdrop belongs to the dialog element, so a tap outside lands on it beyond its own edges.
  const isOutside=event=>{
    const box=dialog.current.getBoundingClientRect();
    return event.target===dialog.current&&(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom);
  };
  const outside=dismissOutside?{
    onPointerDown:event=>{pressedOutside.current=isOutside(event);},
    // Ignore the rest of the quick taps that opened it.
    onClick:event=>{if(pressedOutside.current&&isOutside(event)&&performance.now()-opened.current>450)onClose();},
  }:{};
  useEffect(()=>{
    const previous=document.activeElement;
    const bodyTouchAction=document.body.style.touchAction;
    document.body.style.touchAction='pan-y pinch-zoom';
    dialog.current.showModal();
    opened.current=performance.now();
    dialog.current.querySelector('[data-autofocus]')?.focus();
    return ()=>{document.body.style.touchAction=bodyTouchAction;const target=returnFocus?.()??previous;target?.isConnected&&target.focus();};
  },[]);
  return <dialog ref={dialog} className={`parent-guide caregiver-dialog ${className}`} {...outside} role={confirm?'alertdialog':'dialog'} aria-label={title} onCancel={event=>{event.preventDefault();onClose();}} onKeyDown={event=>{event.stopPropagation();if(event.key==='Escape'){event.preventDefault();onClose();}}}>
    <header className="parent-guide-head"><div>{kicker&&<span className="parent-guide-kicker"><Heart size={15}/>{kicker}</span>}<h2>{title}</h2></div><button className="parent-guide-close" aria-label={closeLabel} title={t('Close')} onClick={onClose}><X size={21}/></button></header>
    <div className="parent-guide-content">{children}</div>
    {footer&&<footer className="parent-guide-footer">{footer}</footer>}
  </dialog>;
}
