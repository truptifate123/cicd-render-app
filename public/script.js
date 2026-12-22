
const roadmap = [
["Introduction to Cybersecurity","Understand cybersecurity fundamentals.",["Understand what cybersecurity means.","Learn the CIA Triad.","Study common cyber threats.","Write notes about cybersecurity."]],
["Cybersecurity Domains","Explore the major areas of cybersecurity.",["Learn network security.","Understand application security.","Explore cloud security.","Research cybersecurity career roles."]],
["Linux Introduction","Discover the Linux operating system.",["Learn Linux distributions.","Understand the Linux file system.","Explore the terminal.","Open a Linux environment."]],
["Linux Commands","Practise essential Linux commands.",["Practise pwd, ls and cd.","Practise mkdir, touch and cat.","Learn cp, mv and rm.","Execute ten Linux commands."]],
["Linux Permissions","Understand users and file permissions.",["Learn users and groups.","Understand chmod and chown.","Study read, write and execute.","Practise file permissions."]],
["Networking Fundamentals","Learn how devices communicate.",["Understand LAN and WAN.","Learn IP addresses.","Understand MAC addresses.","Draw a network diagram."]],
["OSI and TCP/IP","Explore networking layers.",["Study the seven OSI layers.","Learn the TCP/IP model.","Compare both models.","Write examples for each layer."]],
["Ports and Protocols","Understand common network protocols.",["Study HTTP and HTTPS.","Learn SSH, FTP and DNS.","Understand common ports.","Create a ports reference sheet."]],
["Network Tools","Practise network troubleshooting.",["Practise ping.","Explore ipconfig or ip addr.","Practise nslookup.","Explore traceroute."]],
["Network Security","Discover network protection methods.",["Understand firewalls.","Learn VPN concepts.","Study IDS and IPS.","Understand network segmentation."]],
["Python Fundamentals","Start Python programming.",["Install Python.","Learn variables and data types.","Practise conditions and loops.","Write a basic Python program."]],
["Python Functions","Build reusable programs.",["Understand functions.","Practise lists and dictionaries.","Learn file handling.","Create a function-based program."]],
["Python File Handling","Work with files using Python.",["Read text files.","Write data into files.","Understand exceptions.","Create a basic log reader."]],
["Python Security","Explore security-related Python libraries.",["Understand hashing.","Explore hashlib.","Build a file hash calculator.","Compare SHA-256 hashes."]],
["Python Mini Project","Apply Python to a security project.",["Create a password strength checker.","Test sample passwords.","Add input validation.","Document your project."]],
["Ethical Hacking","Understand ethical hacking and its legal boundaries.",["Understand ethical hacking.","Study penetration testing phases.","Learn authorization.","Explore legal practice labs."]],
["Reconnaissance","Learn authorized information gathering.",["Understand passive reconnaissance.","Understand active reconnaissance.","Explore WHOIS concepts.","Practise in an authorized lab."]],
["Vulnerability Assessment","Discover security weaknesses.",["Learn vulnerability concepts.","Understand CVE and CVSS.","Study vulnerability reports.","Explore a safe lab."]],
["Web Application Security","Learn web application security.",["Understand authentication.","Study SQL injection concepts.","Learn about XSS.","Read the OWASP Top 10."]],
["Security Testing","Practise security assessment in a lab.",["Set up a legal practice lab.","Explore a test application.","Identify a sample vulnerability.","Write a security finding."]],
["SOC Fundamentals","Understand Security Operations Centers.",["Understand SOC roles.","Learn SOC analyst responsibilities.","Study security monitoring.","Explore a SOC job description."]],
["Logs and Monitoring","Explore security event logs.",["Understand system logs.","Explore Linux authentication logs.","Learn Windows Event Viewer.","Identify sample suspicious events."]],
["SIEM Fundamentals","Understand security information and event management.",["Learn what SIEM means.","Understand log collection.","Explore Wazuh or Splunk.","Study security alerts."]],
["Incident Response","Learn how security incidents are handled.",["Study incident response phases.","Understand identification.","Learn containment and recovery.","Create an incident checklist."]],
["Threat Intelligence","Understand indicators of compromise.",["Learn about IOCs.","Understand malware categories.","Explore threat intelligence.","Study a public threat report."]],
["Cloud Fundamentals","Understand cloud computing.",["Learn IaaS, PaaS and SaaS.","Understand cloud deployment models.","Explore AWS and Azure.","Study shared responsibility."]],
["Cloud Security","Discover cloud protection methods.",["Understand cloud IAM.","Learn about MFA.","Study cloud data protection.","Understand cloud misconfigurations."]],
["Identity and Access","Explore identity and access management.",["Learn authentication and authorization.","Understand RBAC.","Explore least privilege.","Study MFA."]],
["Cybersecurity Project","Build a practical security project.",["Choose a beginner security project.","Implement its basic features.","Test your project.","Document your project."]],
["Revision and Career","Prepare for your next cybersecurity learning stage.",["Revise Linux and networking.","Review Python and security.","Update your cybersecurity resume.","Plan your next 30 days."]]
];

const tracks = {
1:{name:"Linux Administration",description:"Build the Linux skills used by system administrators and cybersecurity professionals.",topics:["Linux distributions","Terminal and shell commands","Users and permissions","File system and process management"]},
2:{name:"Network Security",description:"Understand how networks communicate and how security teams protect them.",topics:["IP addressing and subnetting","OSI and TCP/IP","Ports and protocols","Firewalls and IDS/IPS"]},
3:{name:"Python Security",description:"Use Python to automate repetitive tasks and build useful security utilities.",topics:["Python fundamentals","Functions and file handling","Hashing and encryption concepts","Security automation projects"]},
4:{name:"Ethical Hacking",description:"Learn ethical security testing with permission in safe environments.",topics:["Ethical hacking fundamentals","Reconnaissance","Vulnerability assessment","Web security and reporting"]},
5:{name:"SOC Analyst",description:"Learn how defensive teams monitor systems and investigate suspicious events.",topics:["SOC fundamentals","Logs and monitoring","SIEM tools","Incident response"]},
6:{name:"Cloud Security",description:"Understand cloud infrastructure and its security responsibilities.",topics:["Cloud service models","Identity and access management","Data protection","Cloud security configuration"]}
};

const STORAGE_KEY="cyberpath_v2_progress";
let saved={};
try{saved=JSON.parse(localStorage.getItem(STORAGE_KEY))||{};}catch(e){}
let completed=saved.completed||{};
let selectedDay=Math.max(1,Math.min(30,Number(saved.selectedDay)||1));

const $=id=>document.getElementById(id);
const taskList=$("task-list");

function saveProgress(){
    localStorage.setItem(STORAGE_KEY,JSON.stringify({completed,selectedDay}));
}

function isComplete(day,index){
    return !!completed[`${day}-${index}`];
}

function totals(){
    let done=0,total=0;
    roadmap.forEach((day,d)=>{
        day[2].forEach((task,i)=>{
            total++;
            if(isComplete(d+1,i))done++;
        });
    });
    return {done,total};
}

function dayDone(day){
    return roadmap[day-1][2].every((task,i)=>isComplete(day,i));
}

function getStreak(){
    let streak=0;
    for(let d=1;d<=30;d++){
        if(dayDone(d))streak++;
        else break;
    }
    return streak;
}

function renderDay(){
    const day=roadmap[selectedDay-1];
    $("day-badge").textContent=`DAY ${String(selectedDay).padStart(2,"0")}`;
    $("topic-title").textContent=day[0];
    $("topic-description").textContent=day[1];
    taskList.innerHTML="";

    day[2].forEach((task,index)=>{
        const label=document.createElement("label");
        label.className=`task ${isComplete(selectedDay,index)?"done":""}`;

        const checkbox=document.createElement("input");
        checkbox.type="checkbox";
        checkbox.checked=isComplete(selectedDay,index);
        checkbox.dataset.index=index;

        const span=document.createElement("span");
        span.textContent=task;

        label.append(checkbox,span);
        taskList.appendChild(label);
    });

    const done=day[2].filter((t,i)=>isComplete(selectedDay,i)).length;
    $("task-count").textContent=`${done} / ${day[2].length} completed`;
    $("previous-day").disabled=selectedDay===1;
    $("next-day").disabled=selectedDay===30||!dayDone(selectedDay);
    $("next-day").style.opacity=$("next-day").disabled?".45":"1";
}

function updateDashboard(){
    const t=totals();
    const percent=Math.round(t.done/t.total*100);
    $("current-day").textContent=`${selectedDay} / 30`;
    $("completed-tasks").textContent=t.done;
    $("progress-number").textContent=percent+"%";
    $("streak-number").textContent=getStreak();

    $("ring-number").textContent=percent+"%";
    $("side-tasks").textContent=`${t.done} / ${t.total}`;
    $("roadmap-streak").textContent=getStreak()+" days";
    $("progress-ring").style.background=`conic-gradient(#9875ff ${percent}%,#293248 ${percent}%)`;
    $("progress-bar").style.width=percent+"%";
    $("progress-message").textContent=percent===100?"Excellent! You completed the roadmap.":percent>=50?"Amazing progress. Keep going!":"Every completed mission makes you stronger.";

    $("progress-current-day").textContent=`${selectedDay} / 30`;
    $("progress-completed").textContent=t.done;
    $("progress-total").textContent=percent+"%";
    $("progress-streak").textContent=getStreak();
    $("progress-ring-secondary-number").textContent=percent+"%";
    $("progress-ring-secondary").style.background=`conic-gradient(#9875ff ${percent}%,#293248 ${percent}%)`;
    $("progress-secondary-bar").style.width=percent+"%";
    $("progress-secondary-tasks").textContent=`${t.done} / ${t.total} tasks`;
    $("progress-secondary-message").textContent=percent===100?"Congratulations! Your 30-day journey is complete.":"Keep learning and building your cybersecurity skills.";
}

function render(){
    renderDay();
    updateDashboard();
    saveProgress();
}

taskList.addEventListener("change",e=>{
    if(!e.target.matches('input[type="checkbox"]'))return;
    const key=`${selectedDay}-${Number(e.target.dataset.index)}`;
    if(e.target.checked)completed[key]=true;
    else delete completed[key];
    render();
});

$("previous-day").addEventListener("click",()=>{
    if(selectedDay>1){selectedDay--;render();}
});

$("next-day").addEventListener("click",()=>{
    if(selectedDay<30&&dayDone(selectedDay)){selectedDay++;render();}
});

const pageNames={
    dashboard:"Overview",
    roadmap:"My Roadmap",
    tracks:"Skill Tracks",
    resources:"Resource Vault",
    progress:"My Progress"
};

function showPage(name){
    if(!pageNames[name])return;
    document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
    $(name).classList.add("active");
    document.querySelectorAll(".nav-link").forEach(link=>{
        link.classList.toggle("active",link.dataset.page===name);
    });
    $("breadcrumb").textContent=pageNames[name];
    $("page-title").innerHTML=name==="dashboard"?'Welcome back, Learner <span>✦</span>':pageNames[name];
    updateDashboard();
    window.scrollTo({top:0,behavior:"smooth"});
}

document.querySelectorAll(".nav-link").forEach(link=>{
    link.addEventListener("click",()=>showPage(link.dataset.page));
});

function openTrack(id){
    const track=tracks[id];
    $("modal-title").textContent=track.name;
    $("modal-description").textContent=track.description;
    $("modal-topics").innerHTML="";
    track.topics.forEach(topic=>{
        const li=document.createElement("li");
        li.textContent=topic;
        $("modal-topics").appendChild(li);
    });
    $("track-modal").classList.add("open");
}

function closeTrack(){
    $("track-modal").classList.remove("open");
}

$("track-modal").addEventListener("click",e=>{
    if(e.target===$("track-modal"))closeTrack();
});

render();
showPage("dashboard");
