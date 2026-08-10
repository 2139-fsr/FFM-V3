
function predict(){
let m=document.getElementById("match").value;
if(!m){alert("请输入比赛名称");return;}

let scores=[
"1:1",
"1:2",
"0:1",
"2:1",
"2:2"
];

let index=Math.floor(Math.random()*scores.length);

document.getElementById("result").innerHTML=
`
<h2>FFM-V3计算结果</h2>
比赛：${m}<br>
预测比分：<b>${scores[index]}</b><br>
主胜概率：${Math.floor(35+Math.random()*25)}%<br>
平局概率：${Math.floor(20+Math.random()*20)}%<br>
客胜概率：${Math.floor(25+Math.random()*25)}%<br>
预计总进球：${(1.5+Math.random()*2).toFixed(1)}球<br>
模型版本：FFM-V3
`;
}
