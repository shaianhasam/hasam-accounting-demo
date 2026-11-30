import{n as a,r as i,j as t,u as l}from"./index-5fSZ6uYs.js";import{E as m}from"./EmptyState-Co4uFliz.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=a("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=a("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=a("SearchX",[["path",{d:"m13.5 8.5-5 5",key:"1cs55j"}],["path",{d:"m8.5 8.5 5 5",key:"a8mexj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);function g({children:r,busy:n=!1}){const e=i.useRef(null),[s,d]=i.useState(320);return i.useLayoutEffect(()=>{if(!e.current||typeof ResizeObserver>"u")return;const o=new ResizeObserver(()=>{var c;const h=Math.ceil(((c=e.current)==null?void 0:c.getBoundingClientRect().height)??0);d(u=>Math.max(u,h))});return o.observe(e.current),()=>o.disconnect()},[]),t.jsx("div",{"aria-busy":n,style:{minHeight:s,overflowAnchor:"none"},children:t.jsx("div",{ref:e,children:r})})}function j({product:r}){const{t:n}=l(),e=r.mobile;if(!e)return null;const s=e.kind==="phone"?e.condition==="new"?"mmNew":"mmUsed":"mm_"+e.condition;return t.jsxs("p",{className:"mt-1.5 flex flex-wrap gap-1.5 text-xs leading-5 text-secondary",children:[t.jsx("span",{className:"rounded-md bg-field px-1.5",children:n(s)}),e.kind==="phone"&&e.status&&t.jsx("span",{children:n("mmStatus_"+e.status)}),e.kind==="phone"&&t.jsx("span",{children:n(e.origin==="local"?"mmLocal":"mmImported")}),e.kind==="part"&&t.jsx("span",{children:n("mmPartsFilter")})]})}function b(){return t.jsx(m,{icon:x,title:"noMatchingProducts",description:"adjustProductFilters",className:"bg-white"})}export{f as L,j as M,b as P,g as S,k as a};
