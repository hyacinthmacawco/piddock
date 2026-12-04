(function () {
  const h = React.createElement;
  function TranstextMenu(p) {
    const target = p.selection || p.hoverContext;
    const highlighted = Array.isArray(p.highlightedTranstext) ? p.highlightedTranstext : [];
    const hasHighlighted = (type, entityId) => highlighted.some(item => item.type === type && (entityId === undefined || item.entityId === entityId));
    const availableTabs = p.sidebarKind === "context" ? ["Extratext"] : ["Intertext", "Hypertext", "Paratext", "Architext", "Metatext", "Hylotext", "Physitext"];
    const [menuTab, setMenuTab] = React.useState(p.sidebarActiveTab || availableTabs[0]);
    React.useEffect(() => setMenuTab(p.sidebarActiveTab || availableTabs[0]), [p.sidebarActiveTab, p.sidebarKind]);
    const tab = menuTab;
    if (!target || !p.position || p.mode !== "full") return null;
    const hasTarget = !!(p.selection || p.hoverContext);
    const option = (name,type,entityId,callback,disabled) => h("label",{className:"transtext-menu-option",key:type+"-"+entityId},
      h("input",{type:"radio",name:"transtext-"+tab,checked:hasHighlighted(type,entityId),disabled:!hasTarget||!!disabled,onChange:callback}),
      h("span",null,name));
    let panel;
    if(tab==="Extratext") panel=h("div",{className:"transtext-menu-options extratext-menu-options"},(p.texts||[]).map(item=>h("label",{className:"transtext-menu-option",key:item.id},h("input",{type:"radio",name:"transtext-extratext",checked:hasHighlighted("extratext",item.id),disabled:!hasTarget,onChange:()=>p.onApplyExtratext(item.id)}),h("span",null,item.title||"Untitled"))));
    else if(tab==="Intertext") panel=h("div",{className:"transtext-menu-options"},option("Allusion","allusion",undefined,p.onAddAllusion,!p.selection));
    else if(tab==="Hypertext") panel=h("div",{className:"transtext-menu-options"},
      (p.fictionalizations||[]).map(x=>option((x.fictionalization||"Untitled")+" → "+(x.fictionalized||"Untitled"),"fictionalization",x.id,()=>p.onApply(x.id))),
      (p.serializationParts||[]).map((x,i)=>option(x.name||("Part "+(i+1)),"serialization",x.id,()=>p.onApplySerializationPart(x.id))),
      !(p.fictionalizations||[]).length&&!(p.serializationParts||[]).length?h("p",{className:"transtext-menu-empty"},"Add parts or fictionalizations in Hypertext."):null);
    else if(tab==="Paratext") {
      const reviews=p.paratext&&Array.isArray(p.paratext.reviews)?p.paratext.reviews:[];
      panel=h("div",{className:"transtext-menu-options"},
        ["title","preface"].map(field=>option(field==="title"?"Title":"Preface","paratext-"+field,field,()=>p.onApplyParatext(field),!(p.paratext[field]||"").trim())),
        (p.chapters||[]).map((x,i)=>option(x.name||("Chapter "+(i+1)),"chapter",x.id,()=>p.onApplyChapter(x.id))),
        option("Prompt","prompt","prompt",p.onApplyPrompt,!(p.prompt||"").trim()),
        reviews.map(review=>option(review.title||"Untitled review","paratext-review",review.id,()=>p.onApplyReview(review.id),!(review.title||"").trim()))
      );
    } else if(tab==="Architext") {
      const genres=p.architext&&Array.isArray(p.architext.genres)?p.architext.genres:[];
      panel=h("div",{className:"transtext-menu-options"},genres.length?genres.map(g=>option(g.name||"Untitled genre","genre",g.id,()=>p.onApplyGenre(g.id),!g.name.trim())):h("p",{className:"transtext-menu-empty"},"Add genres in the Architext tab."));
    } else if(tab==="Metatext") panel=h(Metatext,{narrativeParts:p.narrativeParts,menuMode:true,onApplyNarrativePart:p.onApplyNarrativePart,selectedNarrativePartIds:highlighted.filter(item=>item.type==="narrative").map(item=>item.entityId)});
    else panel=h("div",{className:"transtext-menu-options"},h("p",{className:"transtext-menu-empty"},"No highlightable items yet."));
    return h("div",{className:"transtext-menu",style:{left:p.position.x+"px",top:p.position.y+"px"},role:"group","aria-label":"Transtext menu",onMouseDown:e=>{e.stopPropagation();if(e.target.closest("button"))e.preventDefault();}},
      h("nav",{className:"transtext-menu-tabs","aria-label":"Menu categories"},availableTabs.map(name=>h("button",{type:"button",key:name,className:"transtext-menu-tab"+(tab===name?" is-active":""),onClick:()=>setMenuTab(name)},name))),
      tab !== "Extratext" && tab !== "Hylotext" && tab !== "Physitext" ? h("button",{type:"button",className:"transtext-menu-clear",onClick:()=>p.onClear(tab),title:"Delete highlight","aria-label":"Delete highlight"},h(Icon,{name:"trash-2"})) : null,panel);
  }
  window.TranstextMenu=TranstextMenu;
})();