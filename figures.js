// Figure renderer for the longread: shared helpers + six configs.
// Data comes from ../dashboard/data.js (const P = {...}).
const ZC={DE:"#0073ab",FR:"#f3913a",NL:"#0b7c7f",BE:"#8a6d10",ES:"#b3567e"};
const ZS={DE:"Germany",FR:"France",NL:"Netherlands",BE:"Belgium",ES:"Spain"};
const ax={color:"#5a6b7b",fontSize:11.5};
const split={lineStyle:{color:"#e8edf2"}};
function mk(id,opt){const el=document.getElementById(id);if(!el)return;const c=echarts.init(el,null,{renderer:"canvas"});
  c.setOption(opt);window.addEventListener("resize",()=>c.resize());}
const tip={trigger:"axis",backgroundColor:"#fff",borderColor:"#e2e8f0",textStyle:{color:"#0f172a",fontSize:12.5},
  axisPointer:{type:"cross",label:{backgroundColor:"#334155"}}};
function legend(zones){return{top:2,left:2,itemWidth:14,itemHeight:3,textStyle:{color:"#334155",fontSize:12},
  data:zones.map(z=>ZS[z])}}

mk("f1",{grid:{left:64,right:26,top:34,bottom:34},
  tooltip:Object.assign({},tip,{valueFormatter:v=>v==null?"-":(+v).toLocaleString("en-US")+" EUR/MWh"}),
  legend:legend(["DE","FR","NL","BE"]),
  xAxis:{type:"category",data:P.imbLabels,axisLabel:Object.assign({},ax,{interval:15}),axisLine:{lineStyle:{color:"#cfd8e0"}},axisTick:{show:false}},
  yAxis:{type:"value",name:"EUR/MWh",nameTextStyle:ax,max:16000,axisLabel:ax,splitLine:split},
  series:[
    {name:"Germany",type:"line",data:P.imbSeries.DE,showSymbol:false,lineStyle:{width:2,color:ZC.DE},itemStyle:{color:ZC.DE},
     markLine:{silent:true,symbol:"none",lineStyle:{type:"dashed",color:"#b3567e"},label:{formatter:"NL cap 15,000",color:"#b3567e",fontSize:11},data:[{yAxis:15000}]}},
    {name:"France",type:"line",data:P.imbSeries.FR,showSymbol:false,lineStyle:{width:1.6,color:ZC.FR},itemStyle:{color:ZC.FR}},
    {name:"Netherlands",type:"line",data:P.imbSeries.NL,showSymbol:false,lineStyle:{width:1.6,color:ZC.NL},itemStyle:{color:ZC.NL}},
    {name:"Belgium",type:"line",data:P.imbSeries.BE,showSymbol:false,lineStyle:{width:1.6,color:ZC.BE},itemStyle:{color:ZC.BE}}]});

mk("f2",{grid:{left:58,right:22,top:34,bottom:34},tooltip:Object.assign({},tip,{valueFormatter:v=>(+v).toFixed(0)}),
  legend:legend(["DE","FR","NL","BE"]),
  xAxis:{type:"category",data:P.daLabels,axisLabel:Object.assign({},ax,{interval:15}),axisLine:{lineStyle:{color:"#cfd8e0"}},axisTick:{show:false}},
  yAxis:{type:"value",name:"EUR/MWh",nameTextStyle:ax,axisLabel:ax,splitLine:split},
  series:["DE","FR","NL","BE"].map(z=>({name:ZS[z],type:"line",data:P.daSeries[z],showSymbol:false,lineStyle:{width:1.8,color:ZC[z]},itemStyle:{color:ZC[z]}}))});

mk("f4",{grid:{left:64,right:22,top:34,bottom:34},tooltip:Object.assign({},tip,{valueFormatter:v=>(+v).toLocaleString("en-US")}),
  legend:{top:2,left:2,itemWidth:14,itemHeight:3,textStyle:{color:"#334155",fontSize:12},data:["Day-ahead","Imbalance"]},
  xAxis:{type:"category",data:P.sibLabels,axisLabel:Object.assign({},ax,{interval:15}),axisLine:{lineStyle:{color:"#cfd8e0"}},axisTick:{show:false}},
  yAxis:{type:"value",name:"EUR/MWh",nameTextStyle:ax,axisLabel:ax,splitLine:split},
  series:[
    {name:"Day-ahead",type:"line",data:P.sibSpot,showSymbol:false,lineStyle:{width:1.8,color:ZC.DE},itemStyle:{color:ZC.DE}},
    {name:"Imbalance",type:"line",data:P.sibImb,showSymbol:false,lineStyle:{width:2,color:"#b3567e"},itemStyle:{color:"#b3567e"},
     markArea:{silent:true,itemStyle:{color:"rgba(179,86,126,.08)"},label:{color:"#b3567e",fontSize:11},
       data:[[{name:"imbalance spike",xAxis:"14:00"},{xAxis:"19:00"}]]}}]});

mk("f5",{grid:{left:58,right:22,top:34,bottom:34},tooltip:Object.assign({},tip,{valueFormatter:v=>(+v).toFixed(0)}),
  legend:legend(["DE","FR","NL","BE","ES"]),
  xAxis:{type:"category",data:P.months,axisLabel:ax,axisLine:{lineStyle:{color:"#cfd8e0"}},axisTick:{show:false}},
  yAxis:{type:"value",name:"EUR/MWh",nameTextStyle:ax,axisLabel:ax,splitLine:split},
  series:["DE","FR","NL","BE","ES"].map(z=>({name:ZS[z],type:"line",data:P.spreadSeries[z],showSymbol:true,symbolSize:4,lineStyle:{width:1.8,color:ZC[z]},itemStyle:{color:ZC[z]}}))});

mk("f7",{grid:{left:58,right:22,top:34,bottom:34},tooltip:Object.assign({},tip,{formatter:ps=>{
    const i=ps[0].dataIndex;return P.bessLabels[i]+"<br>"+ps[0].value+" EUR/MWh &middot; "+P.bessAct[i];}}),
  legend:{top:2,left:2,itemWidth:12,itemHeight:9,textStyle:{color:"#334155",fontSize:12},data:["Price","Charge","Discharge"]},
  xAxis:{type:"category",data:P.bessLabels,axisLabel:Object.assign({},ax,{interval:4,rotate:30}),axisLine:{lineStyle:{color:"#cfd8e0"}},axisTick:{show:false}},
  yAxis:{type:"value",name:"EUR/MWh",nameTextStyle:ax,axisLabel:ax,splitLine:split},
  series:[
    {name:"Price",type:"line",data:P.bessPrice,showSymbol:false,lineStyle:{width:1.8,color:"#5a6b7b"},itemStyle:{color:"#5a6b7b"}},
    {name:"Charge",type:"bar",data:P.bessAct.map((a,i)=>a==="charge"?P.bessPrice[i]:null),itemStyle:{color:"#f3913a"},barMaxWidth:16},
    {name:"Discharge",type:"bar",data:P.bessAct.map((a,i)=>a==="discharge"?P.bessPrice[i]:null),itemStyle:{color:"#0b7c7f"},barMaxWidth:16}]});

const FUELC={"Fossil Brown coal/Lignite":"#7c5a3a","Fossil Gas":"#f3913a","Fossil Hard coal":"#5a6b7b","Biomass":"#4d6b1f","Fossil Oil":"#8a6d10","Waste":"#a08a5a","Other":"#94a7b8","B25":"#c6d4e0"};
mk("f8",{grid:{left:64,right:26,top:10,bottom:40},tooltip:Object.assign({},tip,{axisPointer:{type:"shadow"},valueFormatter:v=>(+v).toLocaleString("en-US")+" MW"}),
  xAxis:{type:"value",axisLabel:ax,splitLine:split},
  yAxis:{type:"category",data:P.mixFuel.slice().reverse(),axisLabel:Object.assign({},ax,{fontSize:11.5})},
  series:[{type:"bar",data:P.mixMw.slice().reverse(),barMaxWidth:16,itemStyle:{color:"#0073ab",borderRadius:[0,3,3,0]}}]});


mk("f11",{grid:{left:64,right:26,top:34,bottom:34},tooltip:Object.assign({},tip,{valueFormatter:v=>v==null?"-":(+v).toLocaleString("en-US")+" MW"}),
  legend:{top:2,left:2,itemWidth:14,itemHeight:3,textStyle:{color:"#334155",fontSize:12},data:["Wind forecast","Wind actual","Solar forecast","Solar actual"]},
  xAxis:{type:"category",data:P.fcLabels,axisLabel:Object.assign({},ax,{interval:15}),axisLine:{lineStyle:{color:"#cfd8e0"}},axisTick:{show:false}},
  yAxis:{type:"value",name:"MW",nameTextStyle:ax,axisLabel:ax,splitLine:split},
  series:[
    {name:"Wind forecast",type:"line",data:P.fcWindFc,showSymbol:false,lineStyle:{width:1.8,color:"#0b7c7f",type:"dashed"},itemStyle:{color:"#0b7c7f"}},
    {name:"Wind actual",type:"line",data:P.fcWindAct,showSymbol:false,lineStyle:{width:2.2,color:"#0b7c7f"},itemStyle:{color:"#0b7c7f"},areaStyle:{color:"rgba(11,124,127,.10)"}},
    {name:"Solar forecast",type:"line",data:P.fcSolarFc,showSymbol:false,connectNulls:false,lineStyle:{width:1.6,color:"#f3913a",type:"dashed"},itemStyle:{color:"#f3913a"}},
    {name:"Solar actual",type:"line",data:P.fcSolarAct,showSymbol:false,connectNulls:false,lineStyle:{width:2,color:"#f3913a"},itemStyle:{color:"#f3913a"}}]});


mk("f12",{grid:{left:64,right:26,top:20,bottom:34},tooltip:Object.assign({},tip,{valueFormatter:v=>v==null?"-":(+v).toLocaleString("en-US")+" EUR/MWh"}),
  xAxis:{type:"category",data:P.actLabels,axisLabel:Object.assign({},ax,{interval:11}),axisLine:{lineStyle:{color:"#cfd8e0"}},axisTick:{show:false}},
  yAxis:{type:"value",name:"EUR/MWh",nameTextStyle:ax,max:16000,axisLabel:ax,splitLine:split},
  series:[{name:"Activated balancing energy",type:"line",data:P.actPrice,showSymbol:false,lineStyle:{width:2,color:"#b3567e"},itemStyle:{color:"#b3567e"},areaStyle:{color:"rgba(179,86,126,.10)"},
    markLine:{silent:true,symbol:"none",lineStyle:{type:"dashed",color:"#94a3b8"},label:{formatter:"15,000 cap",color:"#5a6b7b",fontSize:11},data:[{yAxis:15000}]}}]});


mk("f13",{grid:{left:70,right:26,top:26,bottom:44},tooltip:Object.assign({},tip,{valueFormatter:v=>v==null?"-":Math.round(v).toLocaleString("en-US")+" EUR"}),
  xAxis:{type:"category",data:P.scLabels,axisLabel:Object.assign({},ax,{interval:11}),axisLine:{lineStyle:{color:"#cfd8e0"}},axisTick:{show:false}},
  yAxis:{type:"value",name:"EUR",nameTextStyle:ax,axisLabel:Object.assign({},ax,{formatter:v=>Math.round(v/1000)+"k"}),splitLine:split},
  series:[{type:"bar",data:P.scCost,barMaxWidth:9,itemStyle:{color:"#94a7b8",borderRadius:[2,2,0,0]},
    markPoint:{symbolSize:1,label:{formatter:"353,441",position:"top",distance:6,color:"#b3567e",fontSize:11.5,fontWeight:600},data:[{coord:["14:30",353441]}]},emphasis:{itemStyle:{color:"#b3567e"}}}]});
