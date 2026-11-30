(function(){const h=React.createElement;function randomHighlightColor(){const channel=()=>Math.floor(75+Math.random()*170).toString(16).padStart(2,"0");return "#"+channel()+channel()+channel();}function App(){
const [text,setText]=React.useState(""),[transtextOpen,setTranstextOpen]=React.useState(false),[activeSidebarTab,setActiveSidebarTab]=React.useState("Intertext");
const [fictionalizations,setFictionalizations]=React.useState([]),[highlights,setHighlights]=React.useState([]),[allusions,setAllusions]=React.useState([]),[allusionColor,setAllusionColor]=React.useState("#d9e8ff");
const [narrativeParts,setNarrativeParts]=React.useState([]),[narrativeHighlights,setNarrativeHighlights]=React.useState([]);
const [paratext,setParatext]=React.useState({title:"",titleColor:"#fce5cd",preface:"",prefaceColor:"#d9ead3",reviews:[]});
const [architext,setArchitext]=React.useState({genres:[{id:"genre-default",name:"",color:randomHighlightColor()}],poeticForm:"",wordCounts:[{id:"flash-fiction",type:"Flash Fiction",words:500},{id:"short-story",type:"Short Story",words:5000},{id:"novelette",type:"Novelette",words:17500},{id:"novella",type:"Novella",words:40000},{id:"novel",type:"Novel",words:80000},{id:"epic",type:"Epic",words:120000}]});
const [targetWordCount,setTargetWordCount]=React.useState("100"),[selection,setSelection]=React.useState(null),[hoverContext,setHoverContext]=React.useState(null),[menuMode,setMenuMode]=React.useState("hidden"),[menuPosition,setMenuPosition]=React.useState(null),[annotationRecords,setAnnotationRecords]=React.useState([]);
const nextId=React.useRef(1);
function addNarrativePart(){setNarrativeParts(a=>a.concat({id:"narrative-part-"+nextId.current++,description:"",color:randomHighlightColor()}));}
function addFictionalization(){const id="fictionalization-"+nextId.current++;setFictionalizations(a=>a.concat({id,fictionalization:"",fictionalized:"",description:"",color:randomHighlightColor()}));}
function placeMenu(x,y){const width=Math.min(380,window.innerWidth-32);return{x:Math.max(12,Math.min(x+12,window.innerWidth-width-12)),y:Math.max(12,Math.min(y+12,window.innerHeight-220))};}
function handleSelection(s){setSelection(s);setHoverContext(null);if(s){const position=s.position||{x:window.innerWidth/2,y:window.innerHeight/2};setMenuPosition(placeMenu(position.x,position.y));setMenuMode("full");}else{setMenuMode("hidden");}}
function handleHover(target,position){if(!target){setHoverContext(null);if(!selection)setMenuMode("hidden");return;}setHoverContext(target);setSelection(null);if(position){setMenuPosition(placeMenu(position.x,position.y));setMenuMode("compact");}else setMenuMode("hidden");}
function applyAnnotation(type,entityId,color){const target=selection||hoverContext;if(!target||!target.apply)return;if(type==="allusion"){color=randomHighlightColor();setAllusionColor(color);}const id="annotation-"+nextId.current++;target.apply({id,type,color,entityId});setAnnotationRecords(a=>a.concat({id,type,entityId}));if(type==="allusion")setAllusions(a=>a.concat({id,selectedText:target.selectedText,reference:"",description:"",hypotextName:"",hypotextUrl:"",color}));if(type==="fictionalization")setHighlights(a=>a.concat({id,fictionalizationId:entityId}));if(type==="narrative")setNarrativeHighlights(a=>a.concat({id,partId:entityId}));setSelection(null);setHoverContext(null);setMenuMode("hidden");}
function applyFictionalization(id){const x=fictionalizations.find(a=>a.id===id);if(x)applyAnnotation("fictionalization",id,x.color);}
function applyNarrativePart(id){const x=narrativeParts.find(a=>a.id===id);if(x)applyAnnotation("narrative",id,x.color);}
function applyParatext(field){applyAnnotation("paratext-"+field,field,field==="title"?paratext.titleColor:paratext.prefaceColor);}
function applyReview(id){const review=paratext.reviews.find(x=>x.id===id);if(review)applyAnnotation("paratext-review",id,review.color);}
function updateAllusionColor(color){setAllusionColor(color);setAllusions(items=>items.map(item=>({...item,color})));}
function applyGenre(id){const x=architext.genres.find(a=>a.id===id);if(x)applyAnnotation("genre",id,x.color);}
function clearContext(){const t=selection||hoverContext;if(t&&t.clear)t.clear();setSelection(null);setHoverContext(null);setMenuMode("hidden");}
function updateAnnotatedText(values){setAllusions(a=>a.map(x=>values[x.id]!==undefined?{...x,selectedText:values[x.id]}:x));}
const wordCount=text.trim()?text.trim().split(/\s+/).length:0;
const annotationStyles=[
...allusions.map(x=>({id:x.id,type:"allusion",color:x.color||allusionColor})),
...highlights.map(x=>{const f=fictionalizations.find(y=>y.id===x.fictionalizationId);return{id:x.id,type:"fictionalization",color:f?f.color:"#fff2a8"};}),
...narrativeHighlights.map(x=>{const p=narrativeParts.find(y=>y.id===x.partId);return{id:x.id,type:"narrative",color:p?p.color:"transparent"};}),
...annotationRecords.filter(x=>x.type.startsWith("paratext-")).map(x=>({id:x.id,type:x.type,color:x.type==="paratext-title"?paratext.titleColor:x.type==="paratext-preface"?paratext.prefaceColor:(paratext.reviews.find(r=>r.id===x.entityId)||{}).color||"#dddddd"})),
...annotationRecords.filter(x=>x.type==="genre").map(x=>{const g=architext.genres.find(y=>y.id===x.entityId);return{id:x.id,type:"genre",color:g?g.color:"transparent"};})
];
return h(React.Fragment,null,
h("main",{className:"workspace"},h(Text,{value:text,onChange:setText,activeTab:activeSidebarTab,sidebarOpen:transtextOpen,annotationStyles,onSelectionChange:handleSelection,onHoverContext:handleHover,onAnnotatedTextChange:updateAnnotatedText})),
h(ToggleTranstext,{isOpen:transtextOpen,onClick:()=>setTranstextOpen(x=>!x)}),
h(Transtext,{isOpen:transtextOpen,activeTab:activeSidebarTab,onActiveTabChange:setActiveSidebarTab,fictionalizations,onFictionalizationsChange:setFictionalizations,onAddFictionalization:addFictionalization,allusions,onAllusionsChange:setAllusions,allusionColor,onAllusionColorChange:updateAllusionColor,paratext,onParatextChange:setParatext,architext,onArchitextChange:setArchitext,wordCount,narrativeParts,onNarrativePartsChange:setNarrativeParts,onAddNarrativePart:addNarrativePart,targetWordCount,onTargetWordCountChange:setTargetWordCount}),
h(ContextMenu,{selection,hoverContext,mode:menuMode,position:menuPosition,fictionalizations,sidebarActiveTab:activeSidebarTab,paratext,architext,narrativeParts,onApplyParatext:applyParatext,onApplyReview:applyReview,onApplyGenre:applyGenre,onApplyNarrativePart:applyNarrativePart,onExpand:()=>setMenuMode("full"),onApply:applyFictionalization,onAddAllusion:()=>applyAnnotation("allusion",null,allusionColor),onClear:clearContext})
);}
const rootElement=document.getElementById("root");
const root=ReactDOM.createRoot(rootElement);
root.render(h(App));
const renderIcons=()=>{if(window.lucide)window.lucide.createIcons({attrs:{"stroke-width":1.6}});};
new MutationObserver(renderIcons).observe(rootElement,{childList:true,subtree:true});
renderIcons();
window.addEventListener("load",renderIcons,{once:true});})();