// Business Lab — lesson content. VCE Business Management Units 3 and 4 (47 lessons).
// For updates: bump CONTENT_VERSION here AND the CACHE name in sw.js.
// Item types: teach | mcq | word | sort | write
// Every scored item has an id (used by review) and a dp (study-design dot point tag).
var CONTENT_VERSION = "1.1.0";

var DIAGRAM_TREE = `
<svg viewBox="0 0 340 400" class="dg" role="img" aria-label="Decision tree for identifying the type of business">
<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
<g font-size="12" font-family="system-ui,sans-serif">
<rect x="5" y="5" width="200" height="38" rx="6" class="qbox"/>
<text x="105" y="28" text-anchor="middle">Owned by government?</text>
<line x1="205" y1="24" x2="238" y2="24" class="ar" marker-end="url(#ah)"/><text x="221" y="18" text-anchor="middle" font-size="10">yes</text>
<rect x="240" y="5" width="95" height="38" rx="6" class="leaf"/><text x="287" y="28" text-anchor="middle" font-weight="600">GBE</text>
<line x1="105" y1="43" x2="105" y2="68" class="ar" marker-end="url(#ah)"/><text x="115" y="60" font-size="10">no</text>

<rect x="5" y="70" width="200" height="44" rx="6" class="qbox"/>
<text x="105" y="88" text-anchor="middle">Main purpose social, with</text><text x="105" y="104" text-anchor="middle">most profit reinvested in it?</text>
<line x1="205" y1="92" x2="238" y2="92" class="ar" marker-end="url(#ah)"/><text x="221" y="86" text-anchor="middle" font-size="10">yes</text>
<rect x="240" y="70" width="95" height="44" rx="6" class="leaf"/><text x="287" y="88" text-anchor="middle" font-weight="600">Social</text><text x="287" y="104" text-anchor="middle" font-weight="600">enterprise</text>
<line x1="105" y1="114" x2="105" y2="139" class="ar" marker-end="url(#ah)"/><text x="115" y="131" font-size="10">no</text>

<rect x="5" y="141" width="200" height="44" rx="6" class="qbox"/>
<text x="105" y="159" text-anchor="middle">Is it a company? (owned by</text><text x="105" y="175" text-anchor="middle">shareholders, limited liability)</text>
<line x1="60" y1="185" x2="60" y2="226" class="ar" marker-end="url(#ah)"/><text x="40" y="210" font-size="10">no</text>
<line x1="150" y1="185" x2="250" y2="226" class="ar" marker-end="url(#ah)"/><text x="210" y="200" font-size="10">yes</text>

<rect x="5" y="228" width="140" height="38" rx="6" class="qbox"/><text x="75" y="251" text-anchor="middle">One owner?</text>
<rect x="175" y="228" width="160" height="38" rx="6" class="qbox"/><text x="255" y="244" text-anchor="middle">Shares traded on a</text><text x="255" y="259" text-anchor="middle">stock exchange?</text>

<line x1="37" y1="266" x2="37" y2="306" class="ar" marker-end="url(#ah)"/><text x="18" y="290" font-size="10">yes</text>
<line x1="121" y1="266" x2="121" y2="306" class="ar" marker-end="url(#ah)"/><text x="127" y="290" font-size="10">no</text>
<line x1="215" y1="266" x2="215" y2="306" class="ar" marker-end="url(#ah)"/><text x="193" y="290" font-size="10">yes</text>
<line x1="295" y1="266" x2="295" y2="306" class="ar" marker-end="url(#ah)"/><text x="301" y="290" font-size="10">no</text>

<rect x="3" y="308" width="68" height="50" rx="6" class="leaf"/><text x="37" y="330" text-anchor="middle" font-weight="600">Sole</text><text x="37" y="346" text-anchor="middle" font-weight="600">trader</text>
<rect x="75" y="308" width="92" height="50" rx="6" class="leaf"/><text x="121" y="337" text-anchor="middle" font-weight="600">Partnership</text>
<rect x="175" y="308" width="80" height="50" rx="6" class="leaf"/><text x="215" y="324" text-anchor="middle" font-weight="600">Public</text><text x="215" y="338" text-anchor="middle" font-weight="600">listed</text><text x="215" y="352" text-anchor="middle" font-weight="600">company</text>
<rect x="259" y="308" width="78" height="50" rx="6" class="leaf"/><text x="298" y="324" text-anchor="middle" font-weight="600">Private</text><text x="298" y="338" text-anchor="middle" font-weight="600">limited</text><text x="298" y="352" text-anchor="middle" font-weight="600">company</text>
<text x="170" y="390" text-anchor="middle" font-size="10" fill="#555">Social enterprise is defined by purpose, not by legal structure.</text>
</g></svg>`;

var DIAGRAM_EE = `
<svg viewBox="0 0 340 300" class="dg" role="img" aria-label="Two by two grid: efficiency against effectiveness">
<g font-family="system-ui,sans-serif" font-size="12">
<text x="200" y="16" text-anchor="middle" font-weight="600">Objectives achieved? (effectiveness)</text>
<text x="135" y="36" text-anchor="middle">No</text><text x="265" y="36" text-anchor="middle">Yes</text>
<text x="14" y="160" text-anchor="middle" font-weight="600" transform="rotate(-90 14 160)">Resources used well? (efficiency)</text>
<text x="48" y="104" text-anchor="middle">Yes</text><text x="48" y="224" text-anchor="middle">No</text>
<rect x="72" y="44" width="126" height="118" class="cell"/>
<rect x="202" y="44" width="126" height="118" class="cell good"/>
<rect x="72" y="166" width="126" height="118" class="cell bad"/>
<rect x="202" y="166" width="126" height="118" class="cell"/>
<text x="135" y="92" text-anchor="middle" font-weight="600">Efficient,</text><text x="135" y="108" text-anchor="middle" font-weight="600">not effective</text>
<text x="135" y="130" text-anchor="middle" font-size="10">low waste, but</text><text x="135" y="143" text-anchor="middle" font-size="10">misses its target</text>
<text x="265" y="92" text-anchor="middle" font-weight="600">Efficient</text><text x="265" y="108" text-anchor="middle" font-weight="600">and effective</text>
<text x="265" y="130" text-anchor="middle" font-size="10">low waste, and</text><text x="265" y="143" text-anchor="middle" font-size="10">meets its target</text>
<text x="135" y="214" text-anchor="middle" font-weight="600">Neither</text>
<text x="135" y="236" text-anchor="middle" font-size="10">wasteful, and</text><text x="135" y="249" text-anchor="middle" font-size="10">misses its target</text>
<text x="265" y="214" text-anchor="middle" font-weight="600">Effective,</text><text x="265" y="230" text-anchor="middle" font-weight="600">not efficient</text>
<text x="265" y="252" text-anchor="middle" font-size="10">meets its target, but</text><text x="265" y="265" text-anchor="middle" font-size="10">wastes resources</text>
</g></svg>`;

var DIAGRAM_STAKE = `
<svg viewBox="0 0 340 250" class="dg" role="img" aria-label="Business in the centre, internal stakeholders inside the boundary, external stakeholders outside">
<g font-family="system-ui,sans-serif" font-size="12">
<rect x="70" y="50" width="200" height="140" rx="10" class="zone"/>
<text x="170" y="68" text-anchor="middle" font-size="10" fill="#555">INSIDE THE BUSINESS</text>
<circle cx="170" cy="125" r="6" fill="#333"/><text x="170" y="112" text-anchor="middle" font-size="10">business</text>
<text x="120" y="158" text-anchor="middle" font-weight="600">Owners</text>
<text x="170" y="180" text-anchor="middle" font-weight="600">Managers</text>
<text x="220" y="158" text-anchor="middle" font-weight="600">Employees</text>
<text x="40" y="30" text-anchor="middle" font-weight="600">Customers</text>
<text x="300" y="30" text-anchor="middle" font-weight="600">Suppliers</text>
<text x="170" y="225" text-anchor="middle" font-weight="600">General community</text>
<text x="170" y="242" text-anchor="middle" font-size="10" fill="#555">(affected by the business, but not buying from it)</text>
<text x="170" y="30" text-anchor="middle" font-size="10" fill="#555">OUTSIDE THE BUSINESS</text>
</g></svg>`;


var DIAGRAM_STYLES = `
<svg viewBox="0 0 340 350" class="dg" role="img" aria-label="The five management styles, from manager-centred to employee-centred">
<defs><marker id="ah2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
<g font-family="system-ui,sans-serif" font-size="11">
<text x="46" y="16" font-weight="600" font-size="10">STYLE</text><text x="150" y="16" font-weight="600" font-size="10">WHO DECIDES?</text><text x="336" y="16" font-weight="600" font-size="10" text-anchor="end">COMMS</text>
<line x1="12" y1="40" x2="12" y2="292" class="ar" marker-end="url(#ah2)"/>
<circle cx="34" cy="55" r="5" fill="#333"/><text x="46" y="59" font-weight="600" font-size="12">Autocratic</text><text x="150" y="53">Manager alone;</text><text x="150" y="66">tells staff</text><text x="336" y="59" text-anchor="end">One-way</text>
<line x1="26" y1="82" x2="336" y2="82" stroke="#ddd"/>
<circle cx="34" cy="110" r="5" fill="#333"/><text x="46" y="114" font-weight="600" font-size="12">Persuasive</text><text x="150" y="108">Manager alone;</text><text x="150" y="121">sells the decision</text><text x="336" y="114" text-anchor="end">One-way</text>
<line x1="26" y1="137" x2="336" y2="137" stroke="#ddd"/>
<circle cx="34" cy="165" r="5" fill="#333"/><text x="46" y="169" font-weight="600" font-size="12">Consultative</text><text x="150" y="163">Manager, after</text><text x="150" y="176">asking staff</text><text x="336" y="169" text-anchor="end">Two-way</text>
<line x1="26" y1="192" x2="336" y2="192" stroke="#ddd"/>
<circle cx="34" cy="220" r="5" fill="#333"/><text x="46" y="224" font-weight="600" font-size="12">Participative</text><text x="150" y="218">Manager and</text><text x="150" y="231">staff together</text><text x="336" y="224" text-anchor="end">Two-way</text>
<line x1="26" y1="247" x2="336" y2="247" stroke="#ddd"/>
<circle cx="34" cy="275" r="5" fill="#333"/><text x="46" y="279" font-weight="600" font-size="12">Laissez-faire</text><text x="150" y="273">Staff, within</text><text x="150" y="286">broad guidelines</text><text x="336" y="279" text-anchor="end">Two-way</text>
<text x="6" y="315" font-size="10" fill="#555">Arrow: more employee involvement as you go down.</text>
<text x="6" y="330" font-size="10" fill="#555">Autocratic, persuasive: centralised and one-way.</text>
<text x="6" y="345" font-size="10" fill="#555">Consultative: two-way, but still centralised.</text>
</g></svg>`;

var TABLE_STYLE_SKILL = `<table class="mc ss"><tr><th>Style</th><th>Skills relied on most, and how</th></tr>
<tr><td><b>Autocratic</b></td><td>● Decision-making<br>● Communication<br>● Planning<div class="how">Decides alone and fast; gives clear one-way instructions; delegates little.</div></td></tr>
<tr><td><b>Persuasive</b></td><td>● Communication<br>● Leadership<div class="how">Decides alone, then explains and influences staff to accept the decision.</div></td></tr>
<tr><td><b>Consultative</b></td><td>● Communication (two-way)<br>● Interpersonal<br>● Decision-making<div class="how">Asks, listens and builds trust; then makes the final decision.</div></td></tr>
<tr><td><b>Participative</b></td><td>● Interpersonal<br>● Communication (two-way)<br>● Delegation<div class="how">Works with the group to reach shared decisions; handles disagreement.</div></td></tr>
<tr><td><b>Laissez-faire</b></td><td>● Delegation<br>● Planning (broad goals)<div class="how">Sets goals, hands authority to employees, acts as a resource.</div></td></tr>
</table>`;

var DIAGRAM_CULTURE = `
<svg viewBox="0 0 340 230" class="dg" role="img" aria-label="Official culture compared with real culture: aligned versus a gap">
<g font-family="system-ui,sans-serif" font-size="11">
<text x="85" y="16" text-anchor="middle" font-weight="600" font-size="12">Aligned</text>
<text x="255" y="16" text-anchor="middle" font-weight="600" font-size="12">Gap</text>
<text x="6" y="58" font-size="10" fill="#555" transform="rotate(-90 6 58)" text-anchor="middle" dy="4">OFFICIAL</text>
<text x="6" y="168" font-size="10" fill="#555" transform="rotate(-90 6 168)" text-anchor="middle" dy="4">REAL</text>
<rect x="18" y="28" width="134" height="58" rx="6" class="qbox"/><text x="85" y="46" text-anchor="middle" font-size="10" fill="#555">Says</text><text x="85" y="64" text-anchor="middle">“Customers first”</text>
<rect x="188" y="28" width="134" height="58" rx="6" class="qbox"/><text x="255" y="46" text-anchor="middle" font-size="10" fill="#555">Says</text><text x="255" y="64" text-anchor="middle">“Customers first”</text>
<text x="85" y="117" text-anchor="middle" font-size="26" fill="#2e9b4f">=</text>
<text x="255" y="117" text-anchor="middle" font-size="26" fill="#d1453b">≠</text>
<rect x="18" y="138" width="134" height="62" rx="6" class="leaf"/><text x="85" y="155" text-anchor="middle" font-size="10" fill="#555">Does</text><text x="85" y="172" text-anchor="middle">Staff follow up</text><text x="85" y="186" text-anchor="middle">every complaint</text>
<rect x="188" y="138" width="134" height="62" rx="6" class="leaf"/><text x="255" y="155" text-anchor="middle" font-size="10" fill="#555">Does</text><text x="255" y="172" text-anchor="middle">Complaints sit</text><text x="255" y="186" text-anchor="middle">unanswered for days</text>
<text x="170" y="222" text-anchor="middle" font-size="10" fill="#555">Official = what the business states. Real = what people actually do.</text>
</g></svg>`;

var DIAGRAM_CHAIN = `
<svg viewBox="0 0 340 300" class="dg" role="img" aria-label="Chain from HR strategy to business objective">
<defs><marker id="ah3" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
<g font-family="system-ui,sans-serif" font-size="12">
<rect x="40" y="6" width="260" height="50" rx="6" class="qbox"/><text x="170" y="26" text-anchor="middle" font-weight="600">1. HR strategy</text><text x="170" y="44" text-anchor="middle" font-size="11" fill="#444">e.g. training staff on new equipment</text>
<line x1="170" y1="56" x2="170" y2="78" class="ar" marker-end="url(#ah3)"/>
<rect x="40" y="80" width="260" height="50" rx="6" class="qbox"/><text x="170" y="100" text-anchor="middle" font-weight="600">2. Effect on employees</text><text x="170" y="118" text-anchor="middle" font-size="11" fill="#444">more skilled and confident</text>
<line x1="170" y1="130" x2="170" y2="152" class="ar" marker-end="url(#ah3)"/>
<rect x="40" y="154" width="260" height="50" rx="6" class="qbox"/><text x="170" y="174" text-anchor="middle" font-weight="600">3. Result for the business</text><text x="170" y="192" text-anchor="middle" font-size="11" fill="#444">fewer errors, less wasted material</text>
<line x1="170" y1="204" x2="170" y2="226" class="ar" marker-end="url(#ah3)"/>
<rect x="40" y="228" width="260" height="50" rx="6" class="leaf"/><text x="170" y="248" text-anchor="middle" font-weight="600">4. Business objective</text><text x="170" y="266" text-anchor="middle" font-size="11" fill="#444">improve efficiency</text>
<text x="170" y="296" text-anchor="middle" font-size="10" fill="#555">Name the specific objective, and show every link.</text>
</g></svg>`;

var DIAGRAM_MASLOW = (function(){
  var lv=[["Self-actualisation","challenging work; reaching potential"],["Esteem","recognition, status, respect"],["Social","teamwork, friendships at work"],["Safety","safe workplace, job security"],["Physiological","pay that covers food, shelter; breaks"]];
  var g='';for(var i=0;i<5;i++){var w=200+i*32,x=170-w/2,y=6+i*54;
    g+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="50" rx="4" class="'+(i==0?'leaf':'qbox')+'"/>'+
       '<text x="170" y="'+(y+21)+'" text-anchor="middle" font-weight="600">'+lv[i][0]+'</text>'+
       '<text x="170" y="'+(y+38)+'" text-anchor="middle" font-size="10" fill="#444">'+lv[i][1]+'</text>';}
  return '<svg viewBox="0 0 340 310" class="dg" role="img" aria-label="Maslow hierarchy of needs with workplace examples"><g font-family="system-ui,sans-serif" font-size="12">'+g+
   '<text x="170" y="304" text-anchor="middle" font-size="10" fill="#555">Lower needs must be largely met before higher ones motivate.</text></g></svg>';
})();

var DIAGRAM_DRIVES = `
<svg viewBox="0 0 340 260" class="dg" role="img" aria-label="Four drives and the workplace lever for each">
<g font-family="system-ui,sans-serif" font-size="12">
<rect x="6" y="6" width="161" height="112" rx="6" class="qbox"/>
<text x="86" y="30" text-anchor="middle" font-weight="600">Drive to acquire</text><text x="86" y="50" text-anchor="middle" font-size="10" fill="#444">gain things of value,</text><text x="86" y="63" text-anchor="middle" font-size="10" fill="#444">incl. status</text>
<text x="86" y="88" text-anchor="middle" font-size="11">Lever: reward system</text><text x="86" y="104" text-anchor="middle" font-size="10" fill="#444">pay linked to performance</text>
<rect x="173" y="6" width="161" height="112" rx="6" class="qbox"/>
<text x="253" y="30" text-anchor="middle" font-weight="600">Drive to bond</text><text x="253" y="50" text-anchor="middle" font-size="10" fill="#444">form relationships,</text><text x="253" y="63" text-anchor="middle" font-size="10" fill="#444">belong to a group</text>
<text x="253" y="88" text-anchor="middle" font-size="11">Lever: culture</text><text x="253" y="104" text-anchor="middle" font-size="10" fill="#444">teamwork, trust</text>
<rect x="6" y="124" width="161" height="112" rx="6" class="qbox"/>
<text x="86" y="148" text-anchor="middle" font-weight="600">Drive to learn</text><text x="86" y="168" text-anchor="middle" font-size="10" fill="#444">satisfy curiosity,</text><text x="86" y="181" text-anchor="middle" font-size="10" fill="#444">master new things</text>
<text x="86" y="206" text-anchor="middle" font-size="11">Lever: job design</text><text x="86" y="222" text-anchor="middle" font-size="10" fill="#444">meaningful, challenging work</text>
<rect x="173" y="124" width="161" height="112" rx="6" class="qbox"/>
<text x="253" y="148" text-anchor="middle" font-weight="600">Drive to defend</text><text x="253" y="168" text-anchor="middle" font-size="10" fill="#444">protect what you have;</text><text x="253" y="181" text-anchor="middle" font-size="10" fill="#444">seek fairness</text>
<text x="253" y="206" text-anchor="middle" font-size="11">Lever: fair processes</text><text x="253" y="222" text-anchor="middle" font-size="10" fill="#444">transparent appraisal, pay</text>
<text x="170" y="254" text-anchor="middle" font-size="10" fill="#555">No order: all four must be met. One can't make up for another.</text>
</g></svg>`;

var DIAGRAM_TERM = `
<svg viewBox="0 0 340 255" class="dg" role="img" aria-label="Four types of termination grouped by who starts it">
<g font-family="system-ui,sans-serif" font-size="12">
<text x="88" y="18" text-anchor="middle" font-weight="600">Employee chooses</text><text x="88" y="32" text-anchor="middle" font-size="10" fill="#555">(voluntary)</text>
<text x="253" y="18" text-anchor="middle" font-weight="600">Business decides</text><text x="253" y="32" text-anchor="middle" font-size="10" fill="#555">(usually involuntary)</text>
<rect x="8" y="42" width="160" height="88" rx="6" class="qbox"/><text x="88" y="66" text-anchor="middle" font-weight="600">Resignation</text><text x="88" y="88" text-anchor="middle" font-size="10" fill="#444">leaves to do something</text><text x="88" y="101" text-anchor="middle" font-size="10" fill="#444">else, e.g. another job</text>
<rect x="8" y="138" width="160" height="88" rx="6" class="qbox"/><text x="88" y="162" text-anchor="middle" font-weight="600">Retirement</text><text x="88" y="184" text-anchor="middle" font-size="10" fill="#444">usually leaves the</text><text x="88" y="197" text-anchor="middle" font-size="10" fill="#444">workforce altogether</text>
<rect x="173" y="42" width="160" height="88" rx="6" class="leaf"/><text x="253" y="66" text-anchor="middle" font-weight="600">Redundancy</text><text x="253" y="88" text-anchor="middle" font-size="10" fill="#444">the job is no longer</text><text x="253" y="101" text-anchor="middle" font-size="10" fill="#444">needed by anyone</text>
<rect x="173" y="138" width="160" height="88" rx="6" class="leaf"/><text x="253" y="162" text-anchor="middle" font-weight="600">Dismissal</text><text x="253" y="184" text-anchor="middle" font-size="10" fill="#444">because of the employee:</text><text x="253" y="197" text-anchor="middle" font-size="10" fill="#444">conduct or performance</text>
<text x="170" y="248" text-anchor="middle" font-size="10" fill="#555">Redundancy: the job goes. Dismissal: the person goes.</text>
</g></svg>`;

var DIAGRAM_DISPUTE = `
<svg viewBox="0 0 340 295" class="dg" role="img" aria-label="Dispute resolution steps from internal to binding">
<defs><marker id="ah4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
<g font-family="system-ui,sans-serif" font-size="12">
<text x="96" y="14" text-anchor="middle" font-size="10" fill="#555">PROCESS</text><text x="244" y="14" text-anchor="middle" font-size="10" fill="#555">WHO DECIDES?</text><text x="314" y="14" text-anchor="middle" font-size="10" fill="#555">BINDING?</text>
<rect x="6" y="22" width="180" height="64" rx="6" class="qbox"/><text x="96" y="44" text-anchor="middle" font-weight="600">Grievance procedure</text><text x="96" y="62" text-anchor="middle" font-size="10" fill="#444">inside the business: employee,</text><text x="96" y="75" text-anchor="middle" font-size="10" fill="#444">manager, HR talk it through</text>
<text x="244" y="50" text-anchor="middle" font-size="11">The parties</text><text x="244" y="64" text-anchor="middle" font-size="11">themselves</text><text x="314" y="57" text-anchor="middle" font-size="11">No</text>
<line x1="96" y1="86" x2="96" y2="108" class="ar" marker-end="url(#ah4)"/>
<rect x="6" y="110" width="180" height="64" rx="6" class="qbox"/><text x="96" y="132" text-anchor="middle" font-weight="600">Mediation</text><text x="96" y="150" text-anchor="middle" font-size="10" fill="#444">a neutral third party helps</text><text x="96" y="163" text-anchor="middle" font-size="10" fill="#444">the parties reach agreement</text>
<text x="244" y="138" text-anchor="middle" font-size="11">The parties,</text><text x="244" y="152" text-anchor="middle" font-size="11">with help</text><text x="314" y="138" text-anchor="middle" font-size="11">Not</text><text x="314" y="152" text-anchor="middle" font-size="11">usually</text>
<line x1="96" y1="174" x2="96" y2="196" class="ar" marker-end="url(#ah4)"/>
<rect x="6" y="198" width="180" height="64" rx="6" class="leaf"/><text x="96" y="220" text-anchor="middle" font-weight="600">Arbitration</text><text x="96" y="238" text-anchor="middle" font-size="10" fill="#444">an independent third party,</text><text x="96" y="251" text-anchor="middle" font-size="10" fill="#444">e.g. the FWC, hears both sides</text>
<text x="244" y="226" text-anchor="middle" font-size="11">The third</text><text x="244" y="240" text-anchor="middle" font-size="11">party</text><text x="314" y="233" text-anchor="middle" font-size="11" font-weight="700">Yes</text>
<text x="170" y="285" text-anchor="middle" font-size="10" fill="#555">Moving down: more formal; control passes from the parties.</text>
</g></svg>`;

var DIAGRAM_IPO = `
<svg viewBox="0 0 340 215" class="dg" role="img" aria-label="Operations system: inputs, processes, outputs">
<defs><marker id="ah5" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
<g font-family="system-ui,sans-serif" font-size="12">
<rect x="4" y="30" width="96" height="120" rx="6" class="qbox"/><text x="52" y="52" text-anchor="middle" font-weight="600">INPUTS</text>
<text x="52" y="74" text-anchor="middle" font-size="10" fill="#444">resources</text><text x="52" y="87" text-anchor="middle" font-size="10" fill="#444">that go in</text>
<text x="52" y="110" text-anchor="middle" font-size="10">flour, staff,</text><text x="52" y="123" text-anchor="middle" font-size="10">ovens, power</text>
<line x1="100" y1="90" x2="120" y2="90" class="ar" marker-end="url(#ah5)"/>
<rect x="122" y="30" width="96" height="120" rx="6" class="qbox"/><text x="170" y="52" text-anchor="middle" font-weight="600">PROCESSES</text>
<text x="170" y="74" text-anchor="middle" font-size="10" fill="#444">actions that</text><text x="170" y="87" text-anchor="middle" font-size="10" fill="#444">transform them</text>
<text x="170" y="110" text-anchor="middle" font-size="10">mixing, baking,</text><text x="170" y="123" text-anchor="middle" font-size="10">packaging</text>
<line x1="218" y1="90" x2="238" y2="90" class="ar" marker-end="url(#ah5)"/>
<rect x="240" y="30" width="96" height="120" rx="6" class="leaf"/><text x="288" y="52" text-anchor="middle" font-weight="600">OUTPUTS</text>
<text x="288" y="74" text-anchor="middle" font-size="10" fill="#444">the finished</text><text x="288" y="87" text-anchor="middle" font-size="10" fill="#444">good or service</text>
<text x="288" y="110" text-anchor="middle" font-size="10">packaged</text><text x="288" y="123" text-anchor="middle" font-size="10">bread</text>
<text x="170" y="178" text-anchor="middle" font-size="10" fill="#555">Test: is it a thing that goes in (input), an action</text>
<text x="170" y="192" text-anchor="middle" font-size="10" fill="#555">done to it (process), or what comes out (output)?</text>
</g></svg>`;

var DIAGRAM_QUALITY = `
<svg viewBox="0 0 340 245" class="dg" role="img" aria-label="Three quality strategies from narrow to whole-business">
<g font-family="system-ui,sans-serif" font-size="12">
<rect x="6" y="6" width="328" height="64" rx="6" class="qbox"/><text x="16" y="28" font-weight="600">Quality control</text><text x="324" y="28" text-anchor="end" font-size="10" fill="#555">checks OUTPUTS</text>
<text x="16" y="48" font-size="11">Inspect finished products against standards;</text><text x="16" y="62" font-size="11">remove defects before they reach customers.</text>
<rect x="6" y="78" width="328" height="64" rx="6" class="qbox"/><text x="16" y="100" font-weight="600">Quality assurance</text><text x="324" y="100" text-anchor="end" font-size="10" fill="#555">certifies the SYSTEM</text>
<text x="16" y="120" font-size="11">Meet set standards throughout production, often</text><text x="16" y="134" font-size="11">checked by an outside body (e.g. ISO 9001).</text>
<rect x="6" y="150" width="328" height="64" rx="6" class="leaf"/><text x="16" y="172" font-weight="600">Total Quality Management</text><text x="324" y="172" text-anchor="end" font-size="10" fill="#555">WHOLE BUSINESS</text>
<text x="16" y="192" font-size="11">Every employee responsible for quality at every</text><text x="16" y="206" font-size="11">stage; continuous improvement; customer focus.</text>
<text x="170" y="236" text-anchor="middle" font-size="10" fill="#555">Moving down: wider in scope, and earlier: prevention, not detection.</text>
</g></svg>`;

var DIAGRAM_PULL = `
<svg viewBox="0 0 340 200" class="dg" role="img" aria-label="Push versus pull production">
<defs><marker id="ah6" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
<g font-family="system-ui,sans-serif" font-size="12">
<text x="6" y="18" font-weight="600">Push (not lean)</text>
<rect x="6" y="28" width="90" height="40" rx="6" class="qbox"/><text x="51" y="52" text-anchor="middle" font-size="10">Make to forecast</text>
<line x1="96" y1="48" x2="122" y2="48" class="ar" marker-end="url(#ah6)"/>
<rect x="124" y="28" width="90" height="40" rx="6" class="qbox"/><text x="169" y="52" text-anchor="middle" font-size="10">Stockpile</text>
<line x1="214" y1="48" x2="240" y2="48" class="ar" marker-end="url(#ah6)"/>
<rect x="242" y="28" width="92" height="40" rx="6" class="qbox"/><text x="288" y="52" text-anchor="middle" font-size="10">Hope it sells</text>
<text x="6" y="108" font-weight="600">Pull (lean)</text>
<rect x="242" y="118" width="92" height="40" rx="6" class="leaf"/><text x="288" y="142" text-anchor="middle" font-size="10">Customer orders</text>
<line x1="242" y1="138" x2="216" y2="138" class="ar" marker-end="url(#ah6)"/>
<rect x="124" y="118" width="90" height="40" rx="6" class="leaf"/><text x="169" y="142" text-anchor="middle" font-size="10">Make that order</text>
<line x1="124" y1="138" x2="98" y2="138" class="ar" marker-end="url(#ah6)"/>
<rect x="6" y="118" width="90" height="40" rx="6" class="leaf"/><text x="51" y="142" text-anchor="middle" font-size="10">Draw materials</text>
<text x="170" y="186" text-anchor="middle" font-size="10" fill="#555">In pull, customer demand starts production. No overproduction.</text>
</g></svg>`;

var DIAGRAM_GLOBAL = `
<svg viewBox="0 0 340 225" class="dg" role="img" aria-label="Three global considerations: which part of operations happens overseas">
<g font-family="system-ui,sans-serif">
<text x="147" y="16" text-anchor="middle" font-size="9" fill="#555">INPUTS</text><text x="221" y="16" text-anchor="middle" font-size="9" fill="#555">MAKING</text><text x="295" y="16" text-anchor="middle" font-size="9" fill="#555">OTHER WORK</text>
<text x="6" y="46" font-weight="600" font-size="11">Global</text><text x="6" y="60" font-weight="600" font-size="11">sourcing</text><rect x="112" y="28" width="70" height="44" rx="6" class="leaf"/><text x="147" y="47" text-anchor="middle" font-size="10">bought</text><text x="147" y="60" text-anchor="middle" font-size="10">overseas</text><rect x="186" y="28" width="70" height="44" rx="6" class="qbox"/><text x="221" y="47" text-anchor="middle" font-size="10">own plant</text><text x="221" y="60" text-anchor="middle" font-size="10">in Australia</text><rect x="260" y="28" width="70" height="44" rx="6" class="qbox"/><text x="295" y="47" text-anchor="middle" font-size="10">done</text><text x="295" y="60" text-anchor="middle" font-size="10">in-house</text><text x="6" y="106" font-weight="600" font-size="11">Overseas</text><text x="6" y="120" font-weight="600" font-size="11">manufacture</text><rect x="112" y="88" width="70" height="44" rx="6" class="qbox"/><text x="147" y="114" text-anchor="middle" font-size="10">either</text><rect x="186" y="88" width="70" height="44" rx="6" class="leaf"/><text x="221" y="107" text-anchor="middle" font-size="10">own plant</text><text x="221" y="120" text-anchor="middle" font-size="10">overseas</text><rect x="260" y="88" width="70" height="44" rx="6" class="qbox"/><text x="295" y="107" text-anchor="middle" font-size="10">done</text><text x="295" y="120" text-anchor="middle" font-size="10">in-house</text><text x="6" y="166" font-weight="600" font-size="11">Global</text><text x="6" y="180" font-weight="600" font-size="11">outsourcing</text><rect x="112" y="148" width="70" height="44" rx="6" class="qbox"/><text x="147" y="174" text-anchor="middle" font-size="10">either</text><rect x="186" y="148" width="70" height="44" rx="6" class="qbox"/><text x="221" y="174" text-anchor="middle" font-size="10">either</text><rect x="260" y="148" width="70" height="44" rx="6" class="leaf"/><text x="295" y="167" text-anchor="middle" font-size="10">another firm</text><text x="295" y="180" text-anchor="middle" font-size="10">overseas</text>
<text x="170" y="210" text-anchor="middle" font-size="10" fill="#555">Shaded = the part that goes overseas.</text>
</g></svg>`;

var DIAGRAM_PRORE = `
<svg viewBox="0 0 340 200" class="dg" role="img" aria-label="Proactive change happens before a problem; reactive change after">
<defs><marker id="ah7" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
<g font-family="system-ui,sans-serif" font-size="11">
<line x1="10" y1="100" x2="330" y2="100" class="ar" marker-end="url(#ah7)"/><text x="326" y="118" text-anchor="end" font-size="10" fill="#555">time</text>
<line x1="170" y1="88" x2="170" y2="112" stroke="#d1453b" stroke-width="3"/>
<text x="170" y="134" text-anchor="middle" font-weight="600" fill="#d1453b">Problem or pressure</text><text x="170" y="148" text-anchor="middle" font-size="10" fill="#555">e.g. a new competitor opens</text>
<rect x="10" y="20" width="140" height="56" rx="6" class="leaf"/><text x="80" y="40" text-anchor="middle" font-weight="600">PROACTIVE</text><text x="80" y="56" text-anchor="middle" font-size="10">changes before it,</text><text x="80" y="68" text-anchor="middle" font-size="10">anticipating it</text>
<line x1="80" y1="76" x2="80" y2="96" class="ar" marker-end="url(#ah7)"/>
<rect x="190" y="20" width="140" height="56" rx="6" class="qbox"/><text x="260" y="40" text-anchor="middle" font-weight="600">REACTIVE</text><text x="260" y="56" text-anchor="middle" font-size="10">changes after it,</text><text x="260" y="68" text-anchor="middle" font-size="10">in response</text>
<line x1="260" y1="76" x2="260" y2="96" class="ar" marker-end="url(#ah7)"/>
<text x="170" y="185" text-anchor="middle" font-size="10" fill="#555">The test: did the change come before or after the pressure was felt?</text>
</g></svg>`;

function KPI_CHART(title, months, a, aLabel, aMax, b, bLabel, bMax, bPre, bSuf){
  bPre=bPre||''; bSuf=(bSuf===undefined)?'%':bSuf;
  var W=340,H=230,L=40,R=300,T=30,B=170,n=months.length;
  function x(i){return L+(R-L)*i/(n-1);}
  function ya(v){return B-(B-T)*v/aMax;} function yb(v){return B-(B-T)*v/bMax;}
  var g='<text x="170" y="16" text-anchor="middle" font-weight="600" font-size="12">'+title+'</text>';
  g+='<line x1="'+L+'" y1="'+B+'" x2="'+R+'" y2="'+B+'" stroke="#333"/><line x1="'+L+'" y1="'+T+'" x2="'+L+'" y2="'+B+'" stroke="#333"/><line x1="'+R+'" y1="'+T+'" x2="'+R+'" y2="'+B+'" stroke="#333"/>';
  months.forEach(function(m,i){g+='<text x="'+x(i)+'" y="'+(B+14)+'" text-anchor="middle" font-size="9">'+m+'</text>';});
  g+='<text x="'+(L-4)+'" y="'+(T+4)+'" text-anchor="end" font-size="9">'+aMax+'</text><text x="'+(L-4)+'" y="'+B+'" text-anchor="end" font-size="9">0</text>';
  g+='<text x="'+(R+4)+'" y="'+(T+4)+'" font-size="9">'+bPre+bMax+bSuf+'</text><text x="'+(R+4)+'" y="'+B+'" font-size="9">'+bPre+'0'+bSuf+'</text>';
  g+='<polyline fill="none" stroke="#1f6feb" stroke-width="2.5" points="'+a.map(function(v,i){return x(i)+','+ya(v);}).join(' ')+'"/>';
  g+='<polyline fill="none" stroke="#d1453b" stroke-width="2.5" stroke-dasharray="6 4" points="'+b.map(function(v,i){return x(i)+','+yb(v);}).join(' ')+'"/>';
  g+='<line x1="'+L+'" y1="'+(B+28)+'" x2="'+(L+24)+'" y2="'+(B+28)+'" stroke="#1f6feb" stroke-width="2.5"/><text x="'+(L+30)+'" y="'+(B+32)+'" font-size="10">'+aLabel+' (left scale)</text>';
  g+='<line x1="'+L+'" y1="'+(B+46)+'" x2="'+(L+24)+'" y2="'+(B+46)+'" stroke="#d1453b" stroke-width="2.5" stroke-dasharray="6 4"/><text x="'+(L+30)+'" y="'+(B+50)+'" font-size="10">'+bLabel+' (right scale)</text>';
  return '<svg viewBox="0 0 '+W+' '+H+'" class="dg" role="img" aria-label="'+title+'"><g font-family="system-ui,sans-serif">'+g+'</g></svg>';
}
var CHART_WEB = KPI_CHART("Peak Paddle Hire: two KPIs",["Jan","Mar","May","Jul","Sep","Nov"],[8000,7900,6200,4600,3400,2800],"Website hits",9000,[12,12,12,11,9.5,8],"Market share",15);
var CHART_WASTE = KPI_CHART("Green Bowl Meals: two KPIs",["Q1","Q2","Q3","Q4","Q5","Q6"],[400,420,600,780,800,810],"Kg of food wasted",1000,[180,180,180,150,130,120],"Net profit",200,"$","k");

var DIAGRAM_FFA = `
<svg viewBox="0 0 340 250" class="dg" role="img" aria-label="Force field diagram: weighted driving forces push against weighted restraining forces">
<g font-family="system-ui,sans-serif" font-size="11">
<text x="80" y="16" text-anchor="middle" font-weight="600" fill="#2e7d4f">DRIVING forces</text><text x="260" y="16" text-anchor="middle" font-weight="600" fill="#b03a30">RESTRAINING forces</text>
<line x1="170" y1="24" x2="170" y2="200" stroke="#333" stroke-width="3"/><text x="170" y="216" text-anchor="middle" font-size="10" fill="#555">proposed change</text>
<text x="6" y="36" font-size="10">Competitors</text><polygon fill="#2e7d4f" points="56,44.0 154,44.0 154,39.0 166,50 154,61.0 154,56.0 56,56.0"/><text x="52" y="54" text-anchor="end" font-size="11" font-weight="700">5</text><text x="6" y="86" font-size="10">Technology</text><polygon fill="#2e7d4f" points="100,96.0 154,96.0 154,91.0 166,100 154,109.0 154,104.0 100,104.0"/><text x="96" y="104" text-anchor="end" font-size="11" font-weight="700">3</text><text x="6" y="136" font-size="10">Cut costs</text><polygon fill="#2e7d4f" points="122,147.0 154,147.0 154,142.0 166,150 154,158.0 154,153.0 122,153.0"/><text x="118" y="154" text-anchor="end" font-size="11" font-weight="700">2</text><text x="334" y="36" text-anchor="end" font-size="10">Finance</text><polygon fill="#b03a30" points="262,45.0 186,45.0 186,40.0 174,50 186,60.0 186,55.0 262,55.0"/><text x="266" y="54" font-size="11" font-weight="700">4</text><text x="334" y="86" text-anchor="end" font-size="10">Employees</text><polygon fill="#b03a30" points="240,96.0 186,96.0 186,91.0 174,100 186,109.0 186,104.0 240,104.0"/><text x="244" y="104" font-size="11" font-weight="700">3</text><text x="334" y="136" text-anchor="end" font-size="10">Time</text><polygon fill="#b03a30" points="218,147.0 186,147.0 186,142.0 174,150 186,158.0 186,153.0 218,153.0"/><text x="222" y="154" font-size="11" font-weight="700">2</text>
<text x="85" y="185" text-anchor="middle" font-weight="700" fill="#2e7d4f">Total 10</text><text x="255" y="185" text-anchor="middle" font-weight="700" fill="#b03a30">Total 9</text>
<text x="170" y="234" text-anchor="middle" font-size="10" fill="#555">Arrow length = weighting (1 to 5).</text>
<text x="170" y="247" text-anchor="middle" font-size="10" fill="#555">Scores are made up for teaching.</text>
</g></svg>`;

var DIAGRAM_FFA_STEPS = `
<svg viewBox="0 0 340 300" class="dg" role="img" aria-label="Force Field Analysis steps, all before the change begins">
<defs><marker id="ah10" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
<g font-family="system-ui,sans-serif" font-size="11">
<rect x="10" y="6" width="320" height="40" rx="6" class="qbox"/><text x="20" y="24" font-weight="600">Identify</text><text x="20" y="38" font-size="10">list the driving and the restraining forces</text>
<line x1="170" y1="46" x2="170" y2="56" class="ar" marker-end="url(#ah10)"/>
<rect x="10" y="58" width="320" height="40" rx="6" class="qbox"/><text x="20" y="76" font-weight="600">Weighting</text><text x="20" y="90" font-size="10">give each force a score for its strength (e.g. 1 to 5)</text>
<line x1="170" y1="98" x2="170" y2="108" class="ar" marker-end="url(#ah10)"/>
<rect x="10" y="110" width="320" height="40" rx="6" class="qbox"/><text x="20" y="128" font-weight="600">Ranking</text><text x="20" y="142" font-size="10">order the forces; are driving or restraining stronger?</text>
<line x1="170" y1="150" x2="170" y2="160" class="ar" marker-end="url(#ah10)"/>
<rect x="10" y="162" width="320" height="40" rx="6" class="qbox"/><text x="20" y="180" font-weight="600">Implementing a response</text><text x="20" y="194" font-size="10">act to strengthen driving forces, weaken restraining ones</text>
<line x1="170" y1="202" x2="170" y2="212" class="ar" marker-end="url(#ah10)"/>
<rect x="10" y="214" width="320" height="40" rx="6" class="qbox"/><text x="20" y="232" font-weight="600">Evaluating the response</text><text x="20" y="246" font-size="10">re-check the balance of forces: are driving now stronger?</text>
<line x1="170" y1="254" x2="170" y2="264" class="ar" marker-end="url(#ah10)"/>
<rect x="10" y="266" width="320" height="30" rx="6" class="leaf"/><text x="170" y="285" text-anchor="middle" font-weight="600">Only now: the change begins</text>
</g></svg>`;

var DIAGRAM_PORTER = `
<svg viewBox="0 0 340 200" class="dg" role="img" aria-label="Porter's two approaches: lower cost and differentiation">
<g font-family="system-ui,sans-serif" font-size="11">
<text x="170" y="16" text-anchor="middle" font-weight="600" font-size="12">How will we beat our competitors?</text>
<rect x="6" y="28" width="158" height="140" rx="6" class="qbox"/><text x="85" y="50" text-anchor="middle" font-weight="600" font-size="12">Lower cost</text>
<text x="85" y="72" text-anchor="middle" font-size="10">Produce at the lowest</text><text x="85" y="85" text-anchor="middle" font-size="10">cost in the industry</text>
<text x="85" y="108" text-anchor="middle" font-size="10" fill="#444">so it can charge lower</text><text x="85" y="121" text-anchor="middle" font-size="10" fill="#444">prices, or earn more profit</text><text x="85" y="134" text-anchor="middle" font-size="10" fill="#444">at the same price</text>
<text x="85" y="156" text-anchor="middle" font-size="10" font-style="italic">“cheapest”</text>
<rect x="176" y="28" width="158" height="140" rx="6" class="leaf"/><text x="255" y="50" text-anchor="middle" font-weight="600" font-size="12">Differentiation</text>
<text x="255" y="72" text-anchor="middle" font-size="10">Offer something unique</text><text x="255" y="85" text-anchor="middle" font-size="10">that customers value</text>
<text x="255" y="108" text-anchor="middle" font-size="10" fill="#444">so customers will pay a</text><text x="255" y="121" text-anchor="middle" font-size="10" fill="#444">premium price and stay</text><text x="255" y="134" text-anchor="middle" font-size="10" fill="#444">loyal</text>
<text x="255" y="156" text-anchor="middle" font-size="10" font-style="italic">“different”</text>
<text x="170" y="190" text-anchor="middle" font-size="10" fill="#555">The study design names these two approaches.</text>
</g></svg>`;

var DIAGRAM_LEWIN3 = `
<svg viewBox="0 0 340 235" class="dg" role="img" aria-label="Lewin's three-step change model">
<defs><marker id="ah11" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
<g font-family="system-ui,sans-serif" font-size="11">
<rect x="4" y="10" width="100" height="150" rx="6" class="qbox"/><text x="54" y="32" text-anchor="middle" font-weight="600" font-size="12">1. Unfreeze</text>
<text x="54" y="56" text-anchor="middle" font-size="10">Show why the</text><text x="54" y="69" text-anchor="middle" font-size="10">old way must go</text>
<text x="54" y="96" text-anchor="middle" font-size="10" fill="#444">e.g. share KPI</text><text x="54" y="109" text-anchor="middle" font-size="10" fill="#444">data; explain</text><text x="54" y="122" text-anchor="middle" font-size="10" fill="#444">reasons; reduce</text><text x="54" y="135" text-anchor="middle" font-size="10" fill="#444">resistance</text>
<line x1="104" y1="85" x2="118" y2="85" class="ar" marker-end="url(#ah11)"/>
<rect x="120" y="10" width="100" height="150" rx="6" class="qbox"/><text x="170" y="32" text-anchor="middle" font-weight="600" font-size="12">2. Change</text>
<text x="170" y="56" text-anchor="middle" font-size="10">Introduce the</text><text x="170" y="69" text-anchor="middle" font-size="10">new way</text>
<text x="170" y="96" text-anchor="middle" font-size="10" fill="#444">e.g. new system</text><text x="170" y="109" text-anchor="middle" font-size="10" fill="#444">goes live; staff</text><text x="170" y="122" text-anchor="middle" font-size="10" fill="#444">trained and</text><text x="170" y="135" text-anchor="middle" font-size="10" fill="#444">supported</text>
<line x1="220" y1="85" x2="234" y2="85" class="ar" marker-end="url(#ah11)"/>
<rect x="236" y="10" width="100" height="150" rx="6" class="leaf"/><text x="286" y="32" text-anchor="middle" font-weight="600" font-size="12">3. Refreeze</text>
<text x="286" y="56" text-anchor="middle" font-size="10">Embed the new</text><text x="286" y="69" text-anchor="middle" font-size="10">way as normal</text>
<text x="286" y="96" text-anchor="middle" font-size="10" fill="#444">e.g. update</text><text x="286" y="109" text-anchor="middle" font-size="10" fill="#444">policies; reward</text><text x="286" y="122" text-anchor="middle" font-size="10" fill="#444">new habits; block</text><text x="286" y="135" text-anchor="middle" font-size="10" fill="#444">the old ways</text>
<text x="170" y="188" text-anchor="middle" font-size="10" fill="#555">Refreeze = making the change stick.</text>
<text x="170" y="202" text-anchor="middle" font-size="10" fill="#555">It is not the same as evaluating whether it worked.</text>
</g></svg>`;

var DIAGRAM_SENGE = `
<svg viewBox="0 0 340 245" class="dg" role="img" aria-label="Senge's five principles, with systems thinking linking the others">
<g font-family="system-ui,sans-serif" font-size="11">
<line x1="81" y1="70" x2="130" y2="98" stroke="#999"/><line x1="259" y1="70" x2="210" y2="98" stroke="#999"/><line x1="81" y1="176" x2="130" y2="148" stroke="#999"/><line x1="259" y1="176" x2="210" y2="148" stroke="#999"/>
<rect x="95" y="95" width="150" height="56" rx="28" class="leaf"/><text x="170" y="118" text-anchor="middle" font-weight="600">Systems thinking</text><text x="170" y="134" text-anchor="middle" font-size="10">see the whole business</text>
<rect x="6" y="14" width="150" height="56" rx="6" class="qbox"/><text x="81" y="36" text-anchor="middle" font-weight="600">Personal mastery</text><text x="81" y="54" text-anchor="middle" font-size="10">each person keeps learning</text>
<rect x="184" y="14" width="150" height="56" rx="6" class="qbox"/><text x="259" y="36" text-anchor="middle" font-weight="600">Mental models</text><text x="259" y="54" text-anchor="middle" font-size="10">question old assumptions</text>
<rect x="6" y="176" width="150" height="56" rx="6" class="qbox"/><text x="81" y="198" text-anchor="middle" font-weight="600">Shared vision</text><text x="81" y="216" text-anchor="middle" font-size="10">a future all commit to</text>
<rect x="184" y="176" width="150" height="56" rx="6" class="qbox"/><text x="259" y="198" text-anchor="middle" font-weight="600">Team learning</text><text x="259" y="216" text-anchor="middle" font-size="10">learning together in groups</text>
</g></svg>`;

var DIAGRAM_RISK = `
<svg viewBox="0 0 340 150" class="dg" role="img" aria-label="Strategies to overcome resistance, from low risk to high risk">
<g font-family="system-ui,sans-serif" font-size="10">
<text x="6" y="16" font-weight="600" font-size="11" fill="#2e7d4f">LOW RISK</text><text x="334" y="16" text-anchor="end" font-weight="600" font-size="11" fill="#b03a30">HIGH RISK</text>
<rect x="6" y="26" width="56" height="40" rx="6" class="leaf"/><text x="34" y="50" text-anchor="middle">Commun.</text>
<rect x="66" y="26" width="56" height="40" rx="6" class="leaf"/><text x="94" y="50" text-anchor="middle">Empower</text>
<rect x="126" y="26" width="56" height="40" rx="6" class="leaf"/><text x="154" y="50" text-anchor="middle">Support</text>
<rect x="186" y="26" width="56" height="40" rx="6" class="leaf"/><text x="214" y="50" text-anchor="middle">Incentives</text>
<rect x="254" y="26" width="38" height="40" rx="6" fill="#fbe2df" stroke="#b03a30"/><text x="273" y="45" text-anchor="middle" font-size="9">Manip-</text><text x="273" y="56" text-anchor="middle" font-size="9">ulation</text>
<rect x="296" y="26" width="38" height="40" rx="6" fill="#fbe2df" stroke="#b03a30"/><text x="315" y="50" text-anchor="middle" font-size="9">Threat</text>
<text x="124" y="88" text-anchor="middle">Work WITH employees:</text><text x="124" y="101" text-anchor="middle">builds trust, lasting acceptance</text>
<text x="294" y="88" text-anchor="middle">Work ON them:</text><text x="294" y="101" text-anchor="middle">fast; erodes trust</text>
<text x="170" y="136" text-anchor="middle" fill="#555">“Commun.” = communication. “Empower” = empowerment.</text>
</g></svg>`;

var LESSONS = [
/* ===================== LESSON 1 ===================== */
{ id:"L1", unit:"U3 AOS1", title:"Types of businesses", mins:15, dp:"U3.1.1",
  terms:["identify","outline","describe"],
  steps:[
{t:"teach", h:"Six types of business",
 body:`<p>The study design names six types of business. They differ on three questions:</p>
<ol><li><b>Who owns it?</b></li><li><b>Is the owners' liability limited?</b></li><li><b>Can the public buy a share of it?</b></li></ol>
<p><b>Liability</b> is responsibility for the business's debts.</p>
<ul><li><b>Unlimited liability:</b> if the business cannot pay its debts, the owner's <i>personal</i> assets (house, car, savings) can be taken to pay them.</li>
<li><b>Limited liability:</b> an owner can lose only the money they put into the business.</li></ul>`},
{t:"mcq", id:"L1q1", q:"Jai owns a café with unlimited liability. The café closes owing $80 000. What could happen?",
 opts:["Jai's own savings and car could be taken to pay what the café owes",
       "Jai loses the money he put in, but his own savings are protected",
       "The bank must write off the debt because the café has now closed",
       "The debt is shared out among the café's regular customers"],
 a:0, fb:"Unlimited liability means the owner's personal assets can be used to pay business debts. The answer saying his savings are protected describes <i>limited</i> liability, which a café owner with unlimited liability doesn't have."},
{t:"teach", h:"Sole trader and partnership",
 body:`<p><b>Sole trader:</b> a business owned by <b>one person</b>. The owner keeps all the profit, makes all the decisions and has <b>unlimited liability</b>. The business is not legally separate from the owner.</p>
<p><b>Partnership:</b> a business owned by <b>two or more people</b> (usually up to 20) who share the profits, the decisions and the debts. In a standard partnership each partner has <b>unlimited liability</b>, so one partner can be liable for debts another partner created.</p>
<p class="contrast"><b>The one difference that matters:</b> one owner or more than one owner. Both have unlimited liability.</p>`},
{t:"mcq", id:"L1q2", q:"Mia and Tom run a plumbing business together. Tom signs a contract that the business cannot pay. Who is liable?",
 opts:["Both of them, because partners share the debts of the business",
       "Only Tom, because he was the partner who signed the contract",
       "Neither of them, because the business is a separate legal entity",
       "Only Mia, because she owns the larger share of the partnership"],
 a:0, fb:"In a partnership, partners share liability for the business's debts, even debts another partner created."},
{t:"teach", h:"Private limited vs public listed company",
 body:`<p>A <b>company</b> is a <b>separate legal entity</b>: it can own property, sign contracts and be sued in its own name. Its owners are <b>shareholders</b>, and they have <b>limited liability</b>.</p>
<table class="mc"><tr><th></th><th>Private limited company</th><th>Public listed company</th></tr>
<tr><td>Name ends in</td><td>Pty Ltd</td><td>Ltd</td></tr>
<tr><td>Can the public buy shares?</td><td><b>No.</b> Shares are not offered to the public</td><td><b>Yes.</b> Shares are traded on a stock exchange (e.g. the ASX)</td></tr>
<tr><td>Shareholders</td><td>No more than 50 (not counting employees)</td><td>No upper limit</td></tr>
<tr><td>Liability</td><td>Limited</td><td>Limited</td></tr></table>
<p class="contrast"><b>Minimal contrast:</b> the two are alike in most ways. The key difference is whether the public can buy shares on a stock exchange.</p>`},
{t:"mcq", id:"L1q3", q:"Which feature distinguishes a public listed company from a private limited company?",
 opts:["Its shares can be bought by the public on a stock exchange",
       "Its owners have limited liability for the company's debts",
       "It is a separate legal entity that can sign its own contracts",
       "It is owned by shareholders rather than by a sole owner"],
 a:0, fb:"Limited liability, separate legal entity and shareholder ownership are true of <i>both</i> types of company, so they can't distinguish them. Only public trading of shares does."},
{t:"teach", h:"Social enterprise and government business enterprise",
 body:`<p><b>Social enterprise:</b> a business that trades (sells goods or services) to achieve a <b>social, cultural or environmental purpose</b>, and reinvests <b>most of its profit</b> in that purpose. Example: a café that exists to train and employ young people who have been homeless.</p>
<p class="non"><b>Non-example:</b> a charity that runs entirely on donations. It has a social purpose but it does not <i>trade</i>, so it is not a social enterprise.</p>
<p><b>Government business enterprise (GBE):</b> a business <b>owned by government</b> that sells goods or services and is run commercially, usually aiming to make a profit. Example: Australia Post.</p>
<p class="non"><b>Non-example:</b> a government department funded by taxes that does not sell to customers. It is government-owned, but it is not run as a business.</p>`},
{t:"mcq", id:"L1q4", q:"Which of these is a social enterprise?",
 opts:["A bakery that sells bread and uses its profit to employ refugees",
       "A charity that collects donations to fund a homeless shelter",
       "A supermarket chain that donates 1% of its profit to charity",
       "A government department that funds programs for young people"],
 a:0, fb:"A social enterprise must both <b>trade</b> and put <b>most</b> profit towards its purpose. The charity doesn't trade; the supermarket's main purpose is still profit; the department isn't a business."},
{t:"teach", h:"Putting it together", body:`<p>Work down the questions until you reach an answer.</p>${DIAGRAM_TREE}`},
{t:"sort", id:"L1s1", q:"Classify each business.",
 buckets:["Sole trader","Partnership","Private limited company","Public listed company","Social enterprise","GBE"],
 items:[["Three dentists own a practice and share its debts",1],
        ["A family-owned Pty Ltd that has never sold shares to the public",2],
        ["A state-owned water corporation that sells water to households",5],
        ["An electrician who runs her business on her own",0],
        ["A bank whose shares are traded on the ASX",3],
        ["A cleaning business that exists to employ people with disability and reinvests its profit",4]]},
{t:"teach", h:"Command terms: identify, outline, describe",
 body:`<p>Exam questions begin with a <b>command term</b> that tells you what to do. Here are three, each going a step further than the last:</p>
<p><b>Identify</b> means name it. <span class="ex">"A public listed company."</span></p>
<p><b>Outline</b> means give a brief overview of the main points. <span class="ex">"A company owned by shareholders whose shares are traded on a stock exchange."</span></p>
<p><b>Describe</b> means give its features or characteristics. <span class="ex">"A public listed company is a separate legal entity owned by shareholders. Its shares are traded on a stock exchange such as the ASX, so anyone can buy them, and there is no limit to the number of shareholders. Shareholders have limited liability."</span></p>
<p>Use the marks as a guide to length. Examiners note that students who write a long answer to a 2-mark <i>outline</i> question lose time they need later in the paper.</p>`},
{t:"mcq", id:"L1q5", q:"“Identify two types of business that have unlimited liability.” (2 marks). Which response best fits the command term?",
 opts:["Sole trader; partnership.",
       "Businesses that are not companies.",
       "A sole trader has unlimited liability.",
       "Sole traders and also some companies."],
 a:0, fb:"<i>Identify</i> means name them, and two marks means two names. The others either name only one type, give no name at all, or are wrong (companies have limited liability)."},
{t:"mcq", id:"L1q6", q:"“Describe a sole trader.” (2 marks). Which response best fits the command term?",
 opts:["A business owned by one person, who keeps all the profit and makes the decisions, and who has unlimited liability for the business's debts.",
       "A sole trader is a type of business, like a partnership, a private limited company or a public listed company, a GBE or a social enterprise.",
       "A sole trader is a business run by a sole trader, which is a person who trades on their own as the sole owner of their own business.",
       "Sole traders are common in Australia, and many plumbers, electricians and hairdressers choose to set up their businesses in this way."],
 a:0, fb:"<i>Describe</i> asks for features: one owner, keeps the profit, makes the decisions, unlimited liability. The other answers fall short: one just lists other business types; one is circular (it explains a sole trader as a business run by a sole trader); one gives examples of sole traders but no features."},
{t:"word", id:"L1w1", q:"A company's shares are traded on the ASX. Complete the term: ______ listed company.", answers:["public","publicly"], fb:"The study design uses <b>public listed company</b>, but “publicly listed company” means the same thing."},
{t:"mcq", id:"L1q7", q:"Which statement about a private limited company is correct?",
 opts:["Its shareholders can lose only the money they invested",
       "Its shares are sold to the public on a stock exchange",
       "Its owners are liable for its debts from their own savings",
       "It must have at least fifty shareholders to be registered"],
 a:0, fb:"Pty Ltd shareholders have limited liability. Shares are not offered to the public, and there is a <i>maximum</i> of 50 non-employee shareholders, not a minimum."},
{t:"write", id:"L1x1", q:"“Outline one difference between a sole trader and a private limited company.” (2 marks)",
 model:"A sole trader has unlimited liability, so the owner's personal assets can be used to pay business debts, whereas the shareholders of a private limited company have limited liability and can lose only the money they invested.",
 checklist:["Names a <b>feature</b> (e.g. liability, number of owners, separate legal entity)","States what that feature is for <b>both</b> types (a difference needs both sides)","Kept brief: about two sentences for 2 marks"]}
]},

/* ===================== LESSON 2 ===================== */
{ id:"L2", unit:"U3 AOS1", title:"Business objectives", mins:15, dp:"U3.1.2",
  terms:["define"],
  steps:[
{t:"teach", h:"What an objective is",
 body:`<p>A <b>business objective</b> is a goal a business sets out to achieve within a set time. The study design names seven:</p>
<ol><li>to make a profit</li><li>to increase market share</li><li>to improve efficiency</li><li>to improve effectiveness</li><li>to fulfil a market need</li><li>to fulfil a social need</li><li>to meet shareholder expectations</li></ol>
<p>A business usually has several objectives at once.</p>`},
{t:"teach", h:"Profit and market share",
 body:`<p><b>Profit:</b> what is left when a business's <b>expenses</b> are subtracted from its <b>revenue</b>. A business makes a profit when its revenue is greater than its expenses.</p>
<p><b>Market share:</b> one business's sales as a <b>percentage of the total sales</b> in its market.</p>
<p class="contrast"><b>Minimal contrast:</b> if a business's sales rise by 5% but the whole market grows by 20%, its market share <b>falls</b>, even though it is selling more. Market share is about sales <i>relative to competitors</i>.</p>`},
{t:"mcq", id:"L2q1", q:"Last year Brightlane sold $2m in a $20m market. This year it sold $2.2m in a $27.5m market. What happened to its market share?",
 opts:["It fell from 10% to 8%","It rose from 10% to 11%","It stayed steady at 10%","It rose from 8% to 10%"],
 a:0, fb:"2 ÷ 20 = 10%. 2.2 ÷ 27.5 = 8%. Sales rose, but the market grew faster, so market share fell."},
{t:"teach", h:"Efficiency vs effectiveness",
 body:`<p>Examiners report that students often treat these two as the same thing. They are different ideas.</p>
<p><b>Efficiency:</b> how well a business uses its <b>resources</b> (time, materials, labour, money) to produce goods or services. An efficient business produces more output from the same or fewer inputs, with little waste.</p>
<p><b>Effectiveness:</b> the extent to which a business <b>achieves its objectives</b>.</p>
<p>One asks <i>how</i> resources were used. The other asks <i>whether</i> the goal was met. A business can be either one without the other.</p>${DIAGRAM_EE}`},
{t:"mcq", id:"L2q2", q:"A factory cut its waste by 30% this year, but missed its sales target by a wide margin. It was:",
 opts:["efficient, but not effective","effective, but not efficient","both efficient and effective","neither efficient nor effective"],
 a:0, fb:"Less waste means resources were used well (efficiency). Missing the target means the objective wasn't achieved (not effective)."},
{t:"mcq", id:"L2q3", q:"A hospital café met its goal of serving 500 meals a day, but threw out a third of its food each night. It was:",
 opts:["effective, but not efficient","efficient, but not effective","both efficient and effective","neither efficient nor effective"],
 a:0, fb:"It achieved its objective (effective) while wasting resources (not efficient)."},
{t:"sort", id:"L2s1", q:"Is each statement about efficiency or effectiveness?",
 buckets:["Efficiency","Effectiveness"],
 items:[["Producing 100 units using fewer labour hours than last year",0],
        ["Reaching the target of a 5% rise in market share",1],
        ["Reducing the cost of materials for each unit produced",0],
        ["Achieving the goal of opening three new stores this year",1]]},
{t:"teach", h:"Market need, social need, shareholder expectations",
 body:`<p><b>Fulfil a market need:</b> provide goods or services that customers want and will pay for.</p>
<p><b>Fulfil a social need:</b> provide something that benefits society, not only customers or owners. Examples: employing disadvantaged people, or providing a service in a remote town.</p>
<p><b>Meet shareholder expectations:</b> give shareholders the return they expect on their investment. This usually means <b>dividends</b> (a share of the profit) and a <b>rising share price</b>. Only businesses with shareholders (companies) have this objective.</p>`},
{t:"mcq", id:"L2q4", q:"Which type of business is most likely to have “to fulfil a social need” as its <i>main</i> objective?",
 opts:["Social enterprise","Public listed company","Private limited company","Sole trader"],
 a:0, fb:"Recall Lesson 1: a social enterprise exists to achieve a social purpose and reinvests most of its profit in it."},
{t:"mcq", id:"L2q5", q:"Which business could <b>not</b> have “to meet shareholder expectations” as an objective?",
 opts:["Sole trader","Public listed company","Private limited company","A company limited by shares"],
 a:0, fb:"A sole trader has no shareholders. Companies are owned by shareholders."},
{t:"teach", h:"Command term: define",
 body:`<p><b>Define</b> means state the precise meaning of a term and its essential qualities.</p>
<p>A good definition does <b>not use the word being defined</b>. Examiners regularly penalise circular definitions.</p>
<p class="non"><b>Circular:</b> “Efficiency is when a business is efficient with its resources.”</p>
<p class="goodex"><b>Precise:</b> “Efficiency is how well a business uses its resources, such as time, labour and materials, to produce goods or services with minimal waste.”</p>
<p>Only define a term if the question asks you to, or if it helps your answer (for example, in a comparison).</p>`},
{t:"mcq", id:"L2q6", q:"Which is the best definition of <i>effectiveness</i>?",
 opts:["The extent to which a business achieves its stated objectives",
       "How well a business uses its resources to produce its output",
       "When a business is being effective at meeting its main goals",
       "The ability of a business to reduce the waste in production"],
 a:0, fb:"The answers about using resources and reducing waste describe <i>efficiency</i>. The answer “when a business is being effective…” is circular: it uses “effective” to define effectiveness."},
{t:"word", id:"L2w1", q:"Complete the term: a business's sales as a percentage of total sales in its market is its market ______.", answers:["share","shares"], fb:"Market share."},
{t:"mcq", id:"L2q7", q:"A business's revenue was $900 000 and its expenses were $950 000. Which statement is correct?",
 opts:["It made a loss, because its expenses were greater than its revenue",
       "It made a profit, because its revenue was nearly one million dollars",
       "It made a profit of $50 000, because revenue and expenses are added",
       "It made a loss, because its revenue was under one million dollars"],
 a:0, fb:"Profit = revenue − expenses. 900 000 − 950 000 = −50 000: a loss."},
{t:"write", id:"L2x1", q:"“Define efficiency.” (2 marks)",
 model:"Efficiency is how well a business uses its resources, such as time, labour, materials and money, to produce goods or services, aiming for maximum output with minimal waste.",
 checklist:["Does <b>not</b> use the word “efficient” or “efficiency” to explain itself","Refers to <b>resources</b>","Refers to producing output with <b>minimal waste</b> (or least cost)"]}
]},

/* ===================== LESSON 3 ===================== */
{ id:"L3", unit:"U3 AOS1", title:"Stakeholders and conflicts", mins:15, dp:"U3.1.3–4",
  terms:["explain"],
  steps:[
{t:"teach", h:"Who are stakeholders?",
 body:`<p>A <b>stakeholder</b> is an individual or group with an interest in a business: someone who is affected by what the business does, or who can affect it.</p>
<p>The study design names six stakeholder groups:</p>${DIAGRAM_STAKE}`},
{t:"teach", h:"What each group wants",
 body:`<table class="mc"><tr><th>Stakeholder</th><th>Main interests</th></tr>
<tr><td>Owners</td><td>Profit and a return on the money they invested</td></tr>
<tr><td>Managers</td><td>Meeting objectives; their own pay, bonuses and career</td></tr>
<tr><td>Employees</td><td>Fair pay, good conditions, job security, a safe workplace</td></tr>
<tr><td>Customers</td><td>Quality goods and services at a fair price, good service</td></tr>
<tr><td>Suppliers</td><td>Regular orders, fair prices, being paid on time</td></tr>
<tr><td>General community</td><td>Local jobs, ethical behaviour, care for the environment</td></tr></table>`},
{t:"teach", h:"Customers vs general community",
 body:`<p>Examiners report that students confuse these two groups.</p>
<p><b>Customers</b> buy the business's goods or services.</p>
<p><b>The general community</b> are people <b>affected by the business who are not buying from it</b>: neighbours of a factory, residents downstream from it, a town that depends on its jobs.</p>
<p class="contrast"><b>Minimal contrast:</b> a person who buys a mine's coal is a customer. A family living next to the mine who breathes its dust is the general community.</p>`},
{t:"mcq", id:"L3q1", q:"A new distribution centre brings heavy truck traffic past a primary school. The parents complaining are best described as:",
 opts:["the general community","customers of the business","suppliers to the business","employees of the business"],
 a:0, fb:"They are affected by the business but are not buying from it."},
{t:"sort", id:"L3s1", q:"Which stakeholder group is each one?",
 buckets:["Owners","Managers","Employees","Customers","Suppliers","General community"],
 items:[["A farmer who sells milk to a cheese maker",4],
        ["Shareholders in a public listed company",0],
        ["A person who orders a laptop online",3],
        ["Residents near a noisy factory",5],
        ["A checkout operator at a supermarket",2],
        ["The head of a firm's operations department",1]]},
{t:"teach", h:"Why stakeholders conflict",
 body:`<p>A <b>conflict</b> between stakeholders happens when meeting one group's interest works against another group's interest.</p>
<p>To explain a conflict you need three things:</p>
<ol><li>what <b>group A</b> wants</li><li>what <b>group B</b> wants</li><li><b>why</b> both cannot be fully met at once</li></ol>
<p class="goodex"><b>Example:</b> Owners want higher profit, so they may try to keep wage costs down. Employees want higher pay. Every dollar of extra wages is a dollar of extra expense, which lowers profit, so both cannot be fully met at once.</p>`},
{t:"mcq", id:"L3q2", q:"A manufacturer could cut its emissions by installing filters, but the filters are expensive. Which conflict does this create most directly?",
 opts:["Owners want lower costs; the community wants cleaner air",
       "Customers want lower prices; suppliers want higher prices",
       "Managers want promotion; employees want job security",
       "Suppliers want regular orders; owners want lower costs"],
 a:0, fb:"The filters benefit the general community but add costs that reduce owners' profit."},
{t:"teach", h:"Command term: explain",
 body:`<p><b>Explain</b> means give an account of <b>how or why</b> something happens, including causes and effects.</p>
<p>The step students most often leave out is the <b>link</b>: the “because” or “which means” that connects the cause to the effect.</p>
<p class="non"><b>Statement, not explanation:</b> “Owners and employees have a conflict about wages.”</p>
<p class="goodex"><b>Explanation:</b> “Owners want to maximise profit, while employees want higher wages. Because wages are an expense, a pay rise reduces profit, so meeting the employees' interest works against the owners'.”</p>`},
{t:"mcq", id:"L3q3", q:"“Explain one potential conflict between customers and owners.” (3 marks). Which response best meets the command term?",
 opts:["Customers want low prices; owners want high profit. Lower prices reduce the revenue from each sale, so meeting customers' interest cuts owners' profit.",
       "Customers and owners can come into conflict over prices. This is a common type of stakeholder conflict that many different businesses face over time.",
       "Customers are people who buy the goods and services of a business, and owners are the people who have invested their money in the business itself.",
       "Owners want to make a profit and customers want good service. Both of these are important interests, and a business must try to satisfy both groups."],
 a:0, fb:"Only the answer about low prices cutting revenue states both interests <b>and</b> the reason they clash. Of the others, one names the conflict without explaining it, one only defines the two groups, and one gives interests but never shows why they conflict."},
{t:"mcq", id:"L3q4", q:"Which pair has the clearest built-in conflict over the same thing?",
 opts:["Suppliers want higher prices; managers want lower input costs",
       "Customers want quality; employees want a safe workplace",
       "Owners want profit; customers want good customer service",
       "Employees want job security; suppliers want prompt payment"],
 a:0, fb:"Suppliers and managers both care about the price of inputs: a higher price is a gain for suppliers and a cost for the business. The other pairs want different things that don't directly clash."},
{t:"word", id:"L3w1", q:"Neighbours affected by a business's noise belong to which stakeholder group? The general ______.", answers:["community"], fb:"The general community."},
{t:"mcq", id:"L3q5", q:"Recall Lesson 2. A business cuts staff training to reduce costs, then misses its customer-satisfaction target. Which is most accurate?",
 opts:["It may have improved efficiency but reduced effectiveness",
       "It improved effectiveness because it reduced its costs",
       "It improved both its efficiency and its effectiveness",
       "It reduced efficiency, because it spent less on staff"],
 a:0, fb:"Lower costs for the same output can improve efficiency; missing the objective means it was less effective."},
{t:"write", id:"L3x1", q:"“Explain one potential conflict between owners and the general community.” (3 marks)",
 model:"Owners want to maximise profit, so they want to keep costs low. The general community wants the business to protect the local environment, for example by reducing pollution. Because measures such as waste treatment add to costs, they reduce profit, so meeting the community's interest works against the owners' interest.",
 checklist:["States what <b>owners</b> want","States what the <b>general community</b> wants (people affected, not customers)","Gives the <b>link</b>: why meeting one interest works against the other (because… so…)"]}
]},

/* ===================== LESSON 4 ===================== */
{ id:"L4", unit:"U3 AOS1", title:"Management styles", mins:15, dp:"U3.1.5",
  terms:["identify (from evidence)"],
  steps:[
{t:"teach", h:"What a management style is",
 body:`<p>A <b>management style</b> is the overall way a manager goes about managing: how decisions get made and how the manager communicates with employees.</p>
<p>The study design names five styles. Two questions separate them:</p>
<ol><li><b>Who makes the decision?</b> The manager alone (<b>centralised</b>), or shared with employees (<b>decentralised</b>)?</li>
<li><b>Which way does communication flow?</b> <b>One-way</b> (manager to employees) or <b>two-way</b> (employees can respond and give ideas)?</li></ol>${DIAGRAM_STYLES}`},
{t:"teach", h:"Autocratic and persuasive",
 body:`<p><b>Autocratic:</b> the manager makes every decision alone and <b>tells</b> employees what to do. Communication is one-way, top-down. Employees are not asked for input.</p>
<p><b>Persuasive:</b> the manager still makes every decision alone, but then tries to <b>convince</b> employees that it is the right decision, explaining the reasons and benefits. Communication is still essentially one-way.</p>
<p class="contrast"><b>Minimal contrast:</b> both are centralised and one-way. The only difference is what happens <i>after</i> the decision: the autocratic manager tells; the persuasive manager sells.</p>`},
{t:"mcq", id:"L4q1", q:"A manager decides to introduce weekend shifts. At a staff meeting she explains how the change will lift sales and protect jobs, and urges staff to get behind it. Staff were not asked for their views. Which style is this?",
 opts:["Persuasive","Autocratic","Consultative","Participative"],
 a:0, fb:"She decided alone (centralised, so not consultative or participative), but then tried to convince staff of the benefits. Telling without selling would be autocratic."},
{t:"teach", h:"Consultative",
 body:`<p><b>Consultative:</b> the manager <b>asks employees for their ideas and opinions before deciding</b>, but the manager still makes the final decision. Communication is two-way; decision-making remains <b>centralised</b>.</p>
<p class="contrast"><b>Minimal contrast with persuasive:</b> the persuasive manager talks to staff <i>after</i> deciding, to win them over. The consultative manager talks to staff <i>before</i> deciding, to gather ideas.</p>`},
{t:"teach", h:"Participative and laissez-faire",
 body:`<p><b>Participative:</b> the manager and employees <b>make decisions together</b>, often in teams or by agreement. Communication is two-way; decision-making is shared (<b>decentralised</b>).</p>
<p class="contrast"><b>Minimal contrast with consultative:</b> both involve two-way communication. Under consultative, employees give input but <i>the manager</i> decides. Under participative, employees <i>share in</i> the decision.</p>
<p><b>Laissez-faire:</b> the manager sets broad goals and guidelines, then gives employees the freedom to make decisions and do the work their own way. The manager acts mainly as a resource or adviser when asked. Decision-making is decentralised to employees.</p>
<p class="non"><b>Non-example:</b> a manager who is simply absent and gives no goals at all is not using laissez-faire as described here; the style still involves setting goals and being available.</p>`},
{t:"mcq", id:"L4q2", q:"A café owner asks her baristas which new menu items they think will sell, listens to their reasons, and then chooses the items herself. Which style is this?",
 opts:["Consultative","Participative","Persuasive","Laissez-faire"],
 a:0, fb:"Input was sought before the decision, but the owner made the final decision herself. If staff had decided with her, it would be participative."},
{t:"mcq", id:"L4q3", q:"A design firm's director tells her senior architects the budget and deadline for a project, then leaves all design decisions to them, offering advice only when they ask. Which style is this?",
 opts:["Laissez-faire","Participative","Consultative","Autocratic"],
 a:0, fb:"Broad goals set, then decisions handed to experienced employees, with the manager as a resource: laissez-faire."},
{t:"sort", id:"L4s1", q:"Which management style does each manager use?",
 buckets:["Autocratic","Persuasive","Consultative","Participative","Laissez-faire"],
 items:[["Posts the new roster and tells staff it is not up for discussion",0],
        ["Holds a vote with the team to decide the new roster",3],
        ["Surveys staff about rosters, then decides the roster himself",2],
        ["Sets the roster, then explains why it is fairer and asks staff to support it",1],
        ["Tells an experienced team to organise their own roster within the hours budget",4]]},
{t:"teach", h:"Identifying a style from evidence",
 body:`<p>Exam case studies rarely name the style. You have to <b>work it out from evidence</b> in the case, using the two questions.</p>
<p>In 2024 most students correctly identified an autocratic style because the case showed decisions made <b>without consultation</b>, and staff <b>told</b> of them <b>without any attempt to persuade</b>. Both pieces of evidence matter: the second rules out persuasive.</p>
<p class="goodex"><b>Good habit:</b> name the style <i>and</i> point to the evidence. “The manager uses a consultative style, as shown by her asking staff for suggestions before she chose the new supplier herself.”</p>`},
{t:"mcq", id:"L4q4", q:"Which piece of evidence best shows that a manager is <b>autocratic</b> rather than <b>persuasive</b>?",
 opts:["She announced it without giving staff any reasons",
       "She made the decision without asking any staff for input",
       "She expects staff to follow the decision that she has made",
       "She is the person in the business with the final authority"],
 a:0, fb:"Both styles involve deciding alone and expecting compliance. What separates them is whether the manager tries to convince staff. Announcing with no reasons points to autocratic."},
{t:"word", id:"L4w1", q:"Which style gives employees the freedom to make their own decisions within broad guidelines? (one word, hyphen allowed)", answers:["laissez-faire","laissez faire","laissezfaire","laisez-faire","laisser-faire"], fb:"Laissez-faire."},
{t:"mcq", id:"L4q5", q:"Recall Lesson 3. A manager imposes a 6 am start without consulting anyone. Staff are upset, but customers welcome the earlier opening. This is best described as:",
 opts:["a conflict between employees' and customers' interests",
       "a conflict between owners' and suppliers' interests",
       "a conflict between customers' and the community's interests",
       "a conflict between managers' and suppliers' interests"],
 a:0, fb:"Meeting the customers' interest (earlier opening) works against the employees' interest (reasonable hours)."},
{t:"write", id:"L4x1", q:"“Describe the consultative management style.” (3 marks)",
 model:"Under the consultative management style, the manager asks employees for their ideas and opinions before making a decision. Communication is two-way, so employees can contribute suggestions and raise concerns. However, decision-making remains centralised: the manager considers the input but makes the final decision.",
 checklist:["States that employees are <b>asked for input before</b> the decision","Mentions <b>two-way</b> communication","States that the <b>manager makes the final decision</b> (centralised)"]}
]},

/* ===================== LESSON 5 ===================== */
{ id:"L5", unit:"U3 AOS1", title:"Choosing the right style", mins:15, dp:"U3.1.6",
  terms:["discuss","evaluate"],
  steps:[
{t:"teach", h:"There is no single best style",
 body:`<p>Whether a management style is <b>appropriate</b> depends on the situation. The study design names four factors to consider:</p>
<table class="mc"><tr><th>Factor</th><th>Favours autocratic or persuasive</th><th>Favours participative or laissez-faire</th></tr>
<tr><td><b>Nature of the task</b></td><td>Routine or simple tasks; safety-critical tasks; a crisis</td><td>Complex or creative tasks that benefit from many ideas</td></tr>
<tr><td><b>Time</b></td><td>A decision is needed urgently</td><td>There is time to consult and reach agreement</td></tr>
<tr><td><b>Experience of employees</b></td><td>Employees are new or inexperienced</td><td>Employees are skilled and experienced</td></tr>
<tr><td><b>Manager preference</b></td><td colspan="2">The manager's own personality, skills and comfort with sharing control also shape the style used</td></tr></table>
<p>Consultative sits in between: it gathers ideas but keeps the final decision with the manager.</p>`},
{t:"mcq", id:"L5q1", q:"A gas leak is reported in a factory. Staff must be evacuated within minutes. Which style is most appropriate, and why?",
 opts:["Autocratic, because the time available is very short and safety is at risk",
       "Participative, because staff will accept an evacuation they help decide on",
       "Consultative, because the manager should gather staff ideas on evacuation",
       "Laissez-faire, because staff should be trusted to leave the site themselves"],
 a:0, fb:"Time and the nature of the task (a safety crisis) both point to quick, centralised decisions with clear one-way instructions."},
{t:"mcq", id:"L5q2", q:"A software company wants to develop a new app. The team are highly experienced programmers and the launch is a year away. Which style is most appropriate?",
 opts:["Participative or laissez-faire: staff are experienced and time is ample",
       "Autocratic, as the manager is accountable for the success of the launch",
       "Persuasive, as staff need to be convinced the new app is a good idea",
       "Autocratic or persuasive, as the task is complex and important to the firm"],
 a:0, fb:"Experienced employees, a complex creative task and plenty of time all point to involving employees in decisions."},
{t:"mcq", id:"L5q3", q:"A supermarket hires twenty school leavers for its first night-fill shift. Which factor most strongly suggests a more autocratic or persuasive style at first?",
 opts:["Employee experience","Manager preference","Nature of the task","Time available"],
 a:0, fb:"New, inexperienced staff need clear direction before they can contribute to decisions."},
{t:"sort", id:"L5s1", q:"Which factor is each piece of case-study evidence about?",
 buckets:["Nature of the task","Time","Experience of employees","Manager preference"],
 items:[["“The new store must open in two weeks.”",1],
        ["“Most of the team have worked in the industry for over 15 years.”",2],
        ["“The owner has always found it hard to let others decide.”",3],
        ["“The job involves designing a brand-new product range.”",0]]},
{t:"teach", h:"Command terms: discuss vs evaluate",
 body:`<p><b>Discuss</b> means consider the <b>strengths and weaknesses</b> (advantages and disadvantages). No final judgement is required.</p>
<p><b>Evaluate</b> means weigh up the strengths and weaknesses <b>and then make a judgement</b> about the value of the thing.</p>
<p class="contrast"><b>Minimal contrast:</b> the only difference is the judgement at the end. A discuss answer with a judgement isn't wrong, but an evaluate answer <i>without</i> one cannot get full marks.</p>
<p>The examiners are specific about the judgement. It must be <b>based on evidence</b> from the case. These two do not count:</p>
<p class="non">“I think the autocratic style is appropriate.” (opinion only)</p>
<p class="non">“The advantages outweigh the disadvantages, so the autocratic style is best.” (general, no evidence)</p>
<p class="goodex">“The autocratic style is appropriate for Fresh Co. in the short term, because the recall must be completed within 48 hours and most staff are new, so clear instructions matter more than input.”</p>`},
{t:"mcq", id:"L5q4", q:"Which is the strongest final judgement for an <i>evaluate</i> question about a participative style at a small architecture firm?",
 opts:["Overall it is appropriate: the architects are highly experienced and the deadline is months away, so their ideas can be used without delaying the work.",
       "Overall the participative style has more advantages than disadvantages, so it is the most appropriate management style for this business to be using.",
       "Overall I believe the participative style is a good one for this business, because I think that employees always like being included in decisions.",
       "Overall the participative style has both advantages and disadvantages, so the firm should weigh these carefully before it decides which style to use."],
 a:0, fb:"Only the first uses evidence from the case (experience, time) to support the judgement. The others are general, opinion-based, or make no judgement at all."},
{t:"teach", h:"Don't double dip",
 body:`<p>When giving advantages and disadvantages, each point must be <b>genuinely different</b>. Examiners call it “double dipping” when a student simply reverses a point.</p>
<p class="non"><b>Double dip:</b> “An advantage is that decisions are made quickly. A disadvantage is that decisions are not made slowly with input.”</p>
<p class="goodex"><b>Different points:</b> “An advantage is that decisions are made quickly. A disadvantage is that staff may lose motivation because their ideas are ignored.”</p>`},
{t:"mcq", id:"L5q5", q:"A student writes about the laissez-faire style: “An advantage is that it motivates experienced staff. A disadvantage is that it may not motivate staff who lack experience.” What is the problem?",
 opts:["The disadvantage reverses the advantage rather than making a new point",
       "The student should have named a different management style in the answer",
       "Advantages and disadvantages should never both refer to staff motivation",
       "The answer needed a definition of laissez-faire before the advantage"],
 a:0, fb:"That is double dipping. A genuinely different disadvantage might be loss of coordination, or that work drifts away from the business's objectives."},
{t:"mcq", id:"L5q6", q:"Recall Lesson 4. A manager asks experienced staff for ideas on a new layout, then chooses the layout himself. Which style is this?",
 opts:["Consultative","Participative","Persuasive","Laissez-faire"],
 a:0, fb:"Input before the decision, final decision by the manager: consultative."},
{t:"write", id:"L5x1", q:"Case: <i>Kerr Kitchens has hired eight new apprentices. Its manager, Dan, decides every task himself and tells the apprentices exactly what to do.</i> “Evaluate the appropriateness of Dan's management style.” (4 marks)",
 model:"Dan uses an autocratic style. An advantage is that the new apprentices receive clear, direct instructions, which suits their lack of experience and reduces mistakes and safety risks in the kitchen. A disadvantage is that the apprentices are not asked for input, so they may feel undervalued and lose motivation, and Dan may miss useful ideas. Overall the style is appropriate for now, because the apprentices are new and kitchen work carries safety risks; as they gain experience, Dan should move towards a more consultative style.",
 checklist:["Identifies the style (autocratic), using evidence","Gives at least one <b>advantage</b> linked to the case","Gives a <b>different</b> disadvantage (no double dipping)","Ends with a <b>judgement backed by case evidence</b> (e.g. the apprentices' inexperience)"]}
]},

/* ===================== LESSON 6 ===================== */
{ id:"L6", unit:"U3 AOS1", title:"Management skills", mins:15, dp:"U3.1.7",
  terms:["describe (in context)"],
  steps:[
{t:"teach", h:"Style vs skill",
 body:`<p>Examiners report that students confuse <b>styles</b>, <b>skills</b> and <b>strategies</b>.</p>
<p>A <b>management style</b> is the manager's overall approach (Lesson 4).</p>
<p>A <b>management skill</b> is a specific ability a manager uses to carry out the job. The study design names six.</p>
<p class="contrast"><b>Minimal contrast:</b> “laissez-faire” is a style: an overall approach. “Delegation” is a skill: a specific ability a manager uses (and laissez-faire managers use it a lot).</p>`},
{t:"teach", h:"Communication, delegation, planning",
 body:`<p><b>Communication:</b> the transfer of information between people, such as from a manager to employees. It may be verbal, written or non-verbal, and the message must be understood by the receiver.</p>
<p><b>Delegation:</b> giving an employee the authority and responsibility to carry out a task. The manager remains <b>accountable</b> for the outcome.</p>
<p><b>Planning:</b> setting objectives and deciding the strategies and steps needed to achieve them.</p>`},
{t:"teach", h:"Leadership, decision-making, interpersonal",
 body:`<p><b>Leadership:</b> the ability to influence, inspire and guide others to work towards the business's objectives.</p>
<p><b>Decision-making:</b> identifying a goal or problem, considering the alternatives, and selecting the best one.</p>
<p><b>Interpersonal:</b> the ability to relate to and work well with others: building relationships, showing empathy and handling conflict.</p>
<p class="contrast"><b>Minimal contrast:</b> <i>planning</i> sets the objective and the steps to get there; <i>decision-making</i> is choosing between alternatives. Planning involves many decisions, but they are different skills.</p>`},
{t:"mcq", id:"L6q1", q:"A manager gives a senior employee full responsibility for organising the end-of-year stocktake. Which skill is this?",
 opts:["Delegation","Leadership","Planning","Communication"],
 a:0, fb:"Handing authority and responsibility for a task to an employee is delegation."},
{t:"mcq", id:"L6q2", q:"A manager sets a target to cut wastage by 10% over the next year and maps out the steps, deadlines and budget to get there. Which skill is this?",
 opts:["Planning","Decision-making","Delegation","Interpersonal"],
 a:0, fb:"Setting an objective and the steps to achieve it is planning."},
{t:"mcq", id:"L6q3", q:"Which statement correctly distinguishes a style from a skill?",
 opts:["Participative is a style; interpersonal is a skill",
       "Delegation is a style; laissez-faire is a skill",
       "Communication is a style; consultative is a skill",
       "Autocratic is a skill; decision-making is a style"],
 a:0, fb:"The five styles are autocratic, persuasive, consultative, participative and laissez-faire. The six skills are communication, delegation, planning, leadership, decision-making and interpersonal."},
{t:"sort", id:"L6s1", q:"Which management skill is shown?",
 buckets:["Communication","Delegation","Planning","Leadership","Decision-making","Interpersonal"],
 items:[["Choosing between three suppliers after comparing their prices",4],
        ["Sending staff a clear written summary of the new safety rules",0],
        ["Inspiring a team to keep going after losing a big contract",3],
        ["Calmly helping two employees resolve a disagreement",5],
        ["Asking a team leader to take charge of training new staff",1],
        ["Setting next year's sales targets and the steps to reach them",2]]},
{t:"teach", h:"Describing a skill in context",
 body:`<p>In 2025 students were asked to describe <i>how</i> a manager in a case had used the skill of decision-making. High-scoring answers did three things:</p>
<ol><li>showed what the <b>skill</b> is</li><li>linked it to the <b>management style</b> the manager used (a persuasive manager makes decisions alone)</li><li>tied it to <b>specifics from the case</b></li></ol>
<p>Many students went beyond the task, judging whether the decision was a good one. <i>Describe</i> doesn't ask for that.</p>`},
{t:"mcq", id:"L6q4", q:"Case: <i>Priya, an autocratic manager, decided alone to switch the bakery to a cheaper flour supplier after comparing three quotes.</i> Which is the best description of how Priya used decision-making?",
 opts:["Decision-making is choosing the best alternative. Priya compared three quotes and chose the cheapest herself, without staff input, as is typical of her autocratic style.",
       "Decision-making is a very important skill for all managers. Priya made a poor decision, because cheaper flour will likely lower the quality of the bakery's bread over time.",
       "Priya is an autocratic manager who made a decision on her own. An autocratic manager does not ask staff for input before making a decision about suppliers to use.",
       "Decision-making is identifying a goal and selecting from alternatives. Managers use this skill in every business, for example when selecting new suppliers or staff."],
 a:0, fb:"Only the first covers the skill, the style and the case together. One judges the decision (not asked for); one describes the style but not the skill; one gives no link to the case."},
{t:"word", id:"L6w1", q:"Which skill involves giving an employee the authority to complete a task, while the manager stays accountable?", answers:["delegation","delegating"], fb:"Delegation."},
{t:"mcq", id:"L6q5", q:"Recall Lesson 5. A deadline is very tight and the staff are inexperienced. Which style is most appropriate?",
 opts:["Autocratic","Laissez-faire","Participative","Consultative"],
 a:0, fb:"Little time and inexperienced staff both point to a manager-centred style."},
{t:"write", id:"L6x1", q:"Case: <i>Before a store refit, manager Leo emailed staff a timeline, met each team to explain their role, and answered questions.</i> “Describe how Leo used the skill of communication.” (3 marks)",
 model:"Communication is the transfer of information between people so that it is understood by the receiver. Leo used written communication by emailing staff a timeline for the refit, and verbal communication by meeting each team to explain their role. By answering questions, he made the communication two-way, helping staff understand what the refit meant for them.",
 checklist:["Shows what <b>communication</b> means","Uses <b>specific details</b> from the case (email, meetings, questions)","Describes how it was used, without judging whether it was good"]}
]},

/* ===================== LESSON 7 ===================== */
{ id:"L7", unit:"U3 AOS1", title:"How styles and skills connect", mins:15, dp:"U3.1.8",
  terms:["analyse"],
  steps:[
{t:"teach", h:"The style shapes the skills",
 body:`<p>Every manager uses all six skills, but the <b>style</b> they use changes <b>which skills they rely on most</b> and <b>how</b> they use them.</p>${TABLE_STYLE_SKILL}
<p class="sm muted">● = relied on heavily under this style. These are tendencies, not rules.</p>`},
{t:"teach", h:"Same skill, different style",
 body:`<p>The clearest way to see the relationship: look at <b>one skill</b> under two styles.</p>
<p><b>Communication</b></p>
<ul><li>Autocratic: one-way and direct. Clear instructions, no discussion.</li>
<li>Consultative: two-way. The manager must ask good questions and listen.</li></ul>
<p><b>Decision-making</b></p>
<ul><li>Autocratic or persuasive: the manager decides alone and quickly.</li>
<li>Participative: the manager guides a group to a shared decision.</li></ul>
<p><b>Delegation</b></p>
<ul><li>Autocratic: little delegation, as the manager keeps control.</li>
<li>Laissez-faire: heavy delegation. Employees are given authority for whole areas of work.</li></ul>`},
{t:"mcq", id:"L7q1", q:"Which skill does a laissez-faire manager rely on most heavily?",
 opts:["Delegation","Decision-making alone","One-way communication","Close supervision"],
 a:0, fb:"Laissez-faire hands authority to employees, so delegation is central. Making decisions alone and one-way communication belong to manager-centred styles."},
{t:"mcq", id:"L7q2", q:"Why does the persuasive style depend so heavily on communication and leadership skills?",
 opts:["The manager must convince staff to accept a decision made without them",
       "The manager must collect staff ideas before making the final decision",
       "The manager must hand authority for decisions over to the employees",
       "The manager must guide the team to reach an agreement together"],
 a:0, fb:"The persuasive manager decides alone, then has to <i>sell</i> the decision, which takes clear communication and the ability to influence people. The other options describe consultative, laissez-faire and participative."},
{t:"mcq", id:"L7q3", q:"A manager is moving from an autocratic to a participative style. Which skill will she most need to develop?",
 opts:["Interpersonal skills, to work with staff who share in decisions",
       "Decision-making alone, so that she can make faster decisions",
       "One-way communication, so that her instructions are clearer",
       "Planning alone, so that she can set objectives without input"],
 a:0, fb:"Shared decision-making depends on building relationships, handling disagreement and working with a group: interpersonal skills."},
{t:"sort", id:"L7s1", q:"Which style is this skill being used under?",
 buckets:["Autocratic","Consultative","Participative","Laissez-faire"],
 items:[["Communication: asking staff questions, listening, then deciding",1],
        ["Delegation: handing an expert team a whole project to run",3],
        ["Decision-making: chairing a team vote on the new policy",2],
        ["Communication: issuing instructions with no discussion",0]]},
{t:"teach", h:"Command term: analyse",
 body:`<p><b>Analyse</b> means identify the parts and show <b>how they relate</b> to each other, including cause and effect.</p>
<p>Examiners warn that <i>analyse</i> is <b>not</b> the same as listing strengths and weaknesses. For styles and skills, analysing means showing <b>how the style causes the skill to be used in a particular way</b>.</p>
<p class="non"><b>Not analysis:</b> “The autocratic style has the advantage of speed and the disadvantage of low morale.”</p>
<p class="goodex"><b>Analysis:</b> “Because an autocratic manager makes decisions alone, she relies on decision-making and one-way communication; and because she keeps control, she delegates little.”</p>`},
{t:"mcq", id:"L7q4", q:"“Analyse the relationship between the consultative style and the skill of communication.” Which response best fits <i>analyse</i>?",
 opts:["Because consultative managers seek input before deciding, they need two-way communication, asking questions and listening, so staff input can shape the final decision.",
       "An advantage of the consultative style is that staff feel valued, but a disadvantage is that consulting staff can take a long time, so decisions may be slow to be made.",
       "The consultative style is a management style, and communication is one of the six management skills listed in the study design, along with delegation and planning.",
       "Communication is the transfer of information between people. The consultative style is where the manager asks staff for their views before making the final decision."],
 a:0, fb:"Only the first shows <i>how</i> the style affects the skill (the “because… so”). One gives strengths and weaknesses; one classifies; one gives two separate definitions without connecting them."},
{t:"word", id:"L7w1", q:"Which skill is central to building relationships and handling conflict? ______ skills", answers:["interpersonal"], fb:"Interpersonal skills."},
{t:"mcq", id:"L7q5", q:"Recall Lesson 6. Which of these is a management <b>skill</b>, not a style?",
 opts:["Leadership","Persuasive","Consultative","Participative"],
 a:0, fb:"Leadership is one of the six skills. The others are styles."},
{t:"write", id:"L7x1", q:"“Analyse the relationship between the laissez-faire management style and the skill of delegation.” (3 marks)",
 model:"Under the laissez-faire style, the manager sets broad goals and then gives employees the freedom to make decisions. Because of this, the manager relies heavily on delegation, handing employees the authority and responsibility for whole tasks or projects. The style can only work if the manager delegates effectively, choosing experienced employees and staying available as a resource, since the manager remains accountable for the results.",
 checklist:["Shows what the <b>style</b> involves","Shows what <b>delegation</b> involves","Shows the <b>relationship</b> (because the style…, the manager relies on delegation…)","Does <b>not</b> drift into advantages and disadvantages"]}
]},

/* ===================== LESSON 8 ===================== */
{ id:"L8", unit:"U3 AOS1", title:"Corporate culture: official and real", mins:15, dp:"U3.1.9",
  terms:["distinguish"],
  steps:[
{t:"teach", h:"What corporate culture is",
 body:`<p><b>Corporate culture</b> is the shared values, beliefs and behaviours of the people in a business: “the way things are done around here.”</p>
<p>The study design splits it into two parts: <b>official</b> and <b>real</b>.</p>`},
{t:"teach", h:"Official vs real culture",
 body:`<p><b>Official culture:</b> the culture that management <b>states</b> the business has. It is found in formal, visible things such as mission, vision and values statements, logos and slogans, policies, uniforms and dress codes.</p>
<p><b>Real culture:</b> the culture that <b>actually exists</b> day to day. It is shown in how people really behave: how employees treat customers and each other, what gets rewarded, the stories staff tell, and the unwritten rules everyone follows.</p>
${DIAGRAM_CULTURE}
<p>When official and real culture match, the business is more likely to achieve its objectives. When there is a gap, the stated values are not being lived.</p>`},
{t:"mcq", id:"L8q1", q:"A bank's website says “We put customers first.” Is this evidence of official or real culture?",
 opts:["Official, because it is a formal statement made by management",
       "Real, because the statement is published for customers to read",
       "Real, because it describes how the bank wants to treat customers",
       "Official, because it shows how staff behave towards customers"],
 a:0, fb:"A published statement of values is official culture. It tells you what the business says, not how staff actually behave."},
{t:"sort", id:"L8s1", q:"Official or real culture?",
 buckets:["Official culture","Real culture"],
 items:[["A values statement painted on the staffroom wall",0],
        ["Staff regularly staying late to help each other finish",1],
        ["A dress code in the employee handbook",0],
        ["New staff being told “don't bother suggesting ideas here”",1],
        ["The company logo and slogan",0],
        ["Long-serving staff ignoring the official safety checklist",1]]},
{t:"mcq", id:"L8q2", q:"A hotel's mission statement promises “exceptional service”, but staff routinely leave guest complaints unanswered for days. This shows:",
 opts:["a gap between the official culture and the real culture",
       "a strong official culture that matches its real culture",
       "a real culture that is aligned with the stated values",
       "an official culture that has no stated values at all"],
 a:0, fb:"The stated value (official) is not reflected in actual behaviour (real)."},
{t:"teach", h:"Command term: distinguish",
 body:`<p><b>Distinguish</b> means make clear the <b>differences</b> between two things.</p>
<p>Examiners are strict about one thing: a difference must refer to <b>both</b> terms. A statement about only one term isn't a difference.</p>
<p class="non"><b>Not a difference:</b> “Official culture is found in the mission statement.”</p>
<p class="goodex"><b>A difference:</b> “Official culture is what management states in formal documents such as the mission statement, whereas real culture is what actually happens in the day-to-day behaviour of staff.”</p>
<p>Words like <b>whereas</b> and <b>while</b> help keep both sides in every point.</p>`},
{t:"mcq", id:"L8q3", q:"“Distinguish between official and real corporate culture.” (2 marks). Which response best fits the command term?",
 opts:["Official culture is the values management states, e.g. in a mission statement, whereas real culture is how staff actually behave.",
       "Official culture is the values a business states in formal documents such as a mission statement, a code of conduct or its policies.",
       "Real culture is very important, because it affects how staff behave each day and how they treat customers who visit the business.",
       "Both official and real culture are types of corporate culture, and both of them can affect whether a business meets its objectives."],
 a:0, fb:"Only the first states a difference that refers to both terms. One describes only official culture; one describes only real culture; one gives a similarity, not a difference."},
{t:"mcq", id:"L8q4", q:"Recall Lessons 4 and 7. A manager uses an autocratic style for years and never asks for input. What effect is this most likely to have on the <b>real</b> culture?",
 opts:["Staff may learn that their ideas aren't wanted and stop offering them",
       "The mission statement will be rewritten to reflect the autocratic style",
       "Staff will make more of their own decisions without asking the manager",
       "The real culture will match whatever the official values statement says"],
 a:0, fb:"Real culture grows from day-to-day experience. Under a long-term autocratic style, staff may learn that their ideas aren't wanted and stop offering them, whatever the official statements say."},
{t:"word", id:"L8w1", q:"Values written in a mission statement are part of a business's ______ culture.", answers:["official"], fb:"Official culture."},
{t:"mcq", id:"L8q5", q:"Recall Lesson 2. Why is a gap between official and real culture a problem for a business's <b>effectiveness</b>?",
 opts:["Staff behaviour isn't aimed at the stated objectives, so they're less likely to be met",
       "It means the business is using more resources than necessary to produce each unit of output",
       "It means the business will be forced to change from a company to a different business type",
       "It means the business's market share must fall, as customers can read its mission statement"],
 a:0, fb:"Effectiveness is the extent to which objectives are achieved. If real behaviour doesn't match the stated values and goals, the objectives are less likely to be met. The resources option describes efficiency."},
{t:"write", id:"L8x1", q:"Case: <i>Greenleaf Grocers' values statement says “We care for our planet.” In practice, staff throw recyclables in general waste because sorting takes too long.</i> “Distinguish between the official and real culture at Greenleaf Grocers.” (3 marks)",
 model:"Greenleaf's official culture is what management states it values, shown in the values statement “We care for our planet”, whereas its real culture is how staff actually behave, which is to put recyclables in general waste because sorting takes too long. So the official culture claims environmental care, while the real culture puts speed ahead of the environment, showing a gap between the two.",
 checklist:["Defines or explains <b>both</b> official and real culture","Every difference refers to <b>both</b> terms (uses <i>whereas</i> or <i>while</i>)","Uses <b>specific evidence</b> from the case for each"]}
]},

/* ===================== LESSON 9 ===================== */
{ id:"L9", unit:"U3 AOS2", title:"HR management and objectives", mins:15, dp:"U3.2.1",
  terms:["explain (the link)"],
  steps:[
{t:"teach", h:"What HR management is",
 body:`<p><b>Human resource management (HRM)</b> is the effective management of the relationship between a business and its employees, so that the business achieves its objectives.</p>
<p>Employees are one of a business's most important resources. How they are recruited, trained, motivated, rewarded and managed affects how much they produce, how well they serve customers and whether they stay.</p>
<p>So HR decisions are not separate from the business's objectives. They are one of the main ways objectives get achieved.</p>`},
{t:"teach", h:"The chain from strategy to objective",
 body:`<p>To explain how HRM helps an objective, show each link in the chain:</p>${DIAGRAM_CHAIN}`},
{t:"mcq", id:"L9q1", q:"A bakery trains its staff to use a new mixer correctly, so far fewer batches are spoiled. Which objective does this most directly help?",
 opts:["To improve efficiency","To fulfil a social need","To meet shareholder expectations","To fulfil a market need"],
 a:0, fb:"Fewer spoiled batches means less wasted material for the same output: better use of resources, which is efficiency."},
{t:"teach", h:"Common links",
 body:`<table class="mc"><tr><th>HR result</th><th>How it links to objectives</th></tr>
<tr><td>Lower staff turnover</td><td>Less spent recruiting and training replacements, so lower expenses and higher <b>profit</b></td></tr>
<tr><td>Lower absenteeism</td><td>Fewer lost labour hours for the same output, improving <b>efficiency</b></td></tr>
<tr><td>More motivated staff</td><td>Better customer service, more loyal customers, higher sales and <b>market share</b></td></tr>
<tr><td>More skilled staff</td><td>Fewer errors and less waste, improving <b>efficiency</b>; goals met more often, improving <b>effectiveness</b></td></tr></table>`},
{t:"mcq", id:"L9q2", q:"Why does reducing staff turnover usually help a business make a profit?",
 opts:["Less is spent recruiting and training replacements, lowering expenses",
       "The business can charge customers more for its goods and services",
       "Long-serving staff are always paid less than the staff who replace them",
       "It means the business needs fewer suppliers for its raw materials"],
 a:0, fb:"Every resignation brings costs: advertising, interviewing, training. Fewer resignations mean lower expenses, and profit is revenue minus expenses."},
{t:"sort", id:"L9s1", q:"Which stage of the chain is each one?",
 buckets:["HR strategy","Effect on employees","Business objective"],
 items:[["Introducing a bonus for meeting sales targets",0],
        ["Staff put in more effort to reach their targets",1],
        ["To make a profit",2],
        ["Assigning each new employee a mentor",0],
        ["New staff feel supported and stay longer",1],
        ["To increase market share",2]]},
{t:"teach", h:"Command term: explain (the link)",
 body:`<p>In the 2024 exam, a 10-mark question asked how strategies for managing employees affect business objectives. Common errors included:</p>
<ul><li>referring to “objectives” in general without naming <b>which</b> objective</li>
<li>claiming a strategy would improve an objective with <b>no explanation of how</b></li></ul>
<p class="non">“Training helps the business achieve its objectives.”</p>
<p class="goodex">“Training staff on the new mixer reduces errors, so fewer batches are wasted. Using less flour for the same output improves efficiency.”</p>`},
{t:"mcq", id:"L9q3", q:"Which response best explains how an HR strategy affects an objective?",
 opts:["Flexible rosters let staff meet family needs, so fewer take unplanned leave; fewer lost hours lifts efficiency.",
       "Flexible rosters are an HR strategy that will help the business to achieve all of its objectives over time.",
       "Flexible rosters improve objectives such as profit, efficiency, effectiveness and market share in the business.",
       "Flexible rosters are a strategy where staff can choose their own start and finish times on some working days."],
 a:0, fb:"Only the first names a specific objective and shows each link. The others are general, list objectives without saying how, or just describe the strategy."},
{t:"word", id:"L9w1", q:"Managing the relationship between a business and its employees to achieve objectives is ______ resource management.", answers:["human"], fb:"Human resource management (HRM)."},
{t:"mcq", id:"L9q4", q:"Recall Lesson 2. Motivated staff serve customers better, so more customers return and the business's sales grow faster than its competitors'. Which objective is this?",
 opts:["To increase market share","To improve efficiency","To fulfil a social need","To meet shareholder expectations"],
 a:0, fb:"Sales growing faster than competitors' raises the business's share of total market sales."},
{t:"write", id:"L9x1", q:"“Explain the relationship between human resource management and <b>one</b> business objective.” (3 marks)",
 model:"Human resource management is the management of the relationship between the business and its employees to achieve business objectives. For example, by motivating employees through recognition and fair pay, HRM can reduce staff turnover. This lowers the costs of recruiting and training replacements, which reduces expenses and helps the business achieve its objective of making a profit.",
 checklist:["Shows what <b>HRM</b> is","Names <b>one specific</b> objective","Shows each <b>link</b> from HR action to the objective (so… which…)"]}
]},

/* ===================== LESSON 10 ===================== */
{ id:"L10", unit:"U3 AOS2", title:"Maslow's Hierarchy of Needs", mins:15, dp:"U3.2.2",
  terms:["apply"],
  steps:[
{t:"teach", h:"The big idea",
 body:`<p><b>Motivation</b> is what drives a person to act and to keep putting in effort. The study design names three theories of motivation. The first is <b>Maslow's Hierarchy of Needs</b>.</p>
<p>Maslow argued that people are motivated by <b>needs</b>, arranged in a hierarchy of five levels:</p>
<ul><li>Lower needs must be <b>largely satisfied</b> before higher needs start to motivate.</li>
<li>A need that is already satisfied <b>no longer motivates</b>.</li></ul>`},
{t:"teach", h:"The five levels at work", body:`${DIAGRAM_MASLOW}`},
{t:"mcq", id:"L10q1", q:"Which lists Maslow's levels in the correct order, from the bottom up?",
 opts:["Physiological, safety, social, esteem, self-actualisation",
       "Physiological, social, safety, esteem, self-actualisation",
       "Safety, physiological, social, esteem, self-actualisation",
       "Physiological, safety, esteem, social, self-actualisation"],
 a:0, fb:"Physiological → safety → social → esteem → self-actualisation."},
{t:"mcq", id:"L10q2", q:"An employee's wage barely covers rent and food. According to Maslow, which need is not yet met?",
 opts:["Physiological","Esteem","Social","Self-actualisation"],
 a:0, fb:"Pay that covers food and shelter meets physiological needs, the base of the hierarchy."},
{t:"mcq", id:"L10q3", q:"A business presents an “Employee of the Month” award at a staff meeting. Which need does this mainly target?",
 opts:["Esteem","Safety","Physiological","Self-actualisation"],
 a:0, fb:"Public recognition and respect meet esteem needs."},
{t:"sort", id:"L10s1", q:"Which level of need does each workplace practice mainly meet?",
 buckets:["Physiological","Safety","Social","Esteem","Self-actualisation"],
 items:[["Paying a wage that covers living costs",0],
        ["Offering permanent contracts for job security",1],
        ["Team lunches and team-based projects",2],
        ["Publicly recognising excellent work",3],
        ["Giving staff challenging projects that stretch their abilities",4],
        ["Providing safe equipment and safety training",1]]},
{t:"teach", h:"Applying the theory",
 body:`<p>A manager can use Maslow by working out <b>which level an employee has reached</b>, then providing for the <b>next need up</b>, because a need that's already met no longer motivates.</p>
<p class="goodex"><b>Example:</b> a team already has fair pay, secure jobs and good working relationships. More pay or team events will motivate them little. Recognition and promotion opportunities (esteem) are more likely to lift effort.</p>
<p><b>Limitations:</b> people don't always follow the order (some seek challenge before they have job security); different people have different needs at the same time; and needs are hard for a manager to see.</p>`},
{t:"mcq", id:"L10q4", q:"Staff at a factory are well paid, have secure jobs and get on well together. According to Maslow, what should the manager focus on next?",
 opts:["Recognition and opportunities for status","A further rise in base pay for all staff","Longer contracts for better job security","More social events to build friendships"],
 a:0, fb:"Physiological, safety and social needs are met, so they no longer motivate. Esteem is the next level up."},
{t:"mcq", id:"L10q5", q:"Which is a limitation of Maslow's theory for managers?",
 opts:["Some people seek higher needs before lower ones are met",
       "It places too much emphasis on goals set by the manager",
       "It does not include a level for pay or for basic survival",
       "It applies only to employees in manufacturing businesses"],
 a:0, fb:"People don't always climb in strict order. The theory does include survival needs (physiological), it isn't about goals, and it isn't limited to manufacturing."},
{t:"word", id:"L10w1", q:"Maslow's highest level: self-______", answers:["actualisation","actualization"], fb:"Self-actualisation."},
{t:"mcq", id:"L10q6", q:"Recall Lesson 9. Meeting staff's social needs reduces resignations. Which objective does this most directly help, and how?",
 opts:["Profit, by cutting recruitment and training costs",
       "Market share, by lowering the prices it charges",
       "Social need, by giving the community more jobs",
       "Efficiency, by buying cheaper raw materials"],
 a:0, fb:"Fewer resignations means less spent replacing staff, lowering expenses and lifting profit."},
{t:"write", id:"L10x1", q:"“Explain how a manager could use Maslow's Hierarchy of Needs to motivate employees.” (3 marks)",
 model:"Maslow's Hierarchy of Needs states that people are motivated by five levels of needs (physiological, safety, social, esteem and self-actualisation) and that lower needs must be largely met before higher needs motivate. A manager could identify the level employees have reached and provide for the next need. For example, if staff have fair pay, job security and good relationships, the manager could introduce recognition such as awards or promotion opportunities to meet esteem needs. Because this need is not yet satisfied, meeting it motivates staff to put in more effort.",
 checklist:["Outlines the <b>theory</b> (levels; lower needs met first)","Gives a <b>specific action</b> a manager could take","Shows the <b>link to motivation</b> (why it makes staff put in more effort)"]}
]},

/* ===================== LESSON 11 ===================== */
{ id:"L11", unit:"U3 AOS2", title:"Locke and Latham's Goal Setting Theory", mins:15, dp:"U3.2.2",
  terms:["apply to a case"],
  steps:[
{t:"teach", h:"The big idea",
 body:`<p><b>Locke and Latham's Goal Setting Theory</b> states that employees are motivated to perform better when they work towards <b>specific and challenging goals</b>, rather than vague goals like “do your best”.</p>
<p>The theory has <b>five principles</b> for setting goals that motivate.</p>`},
{t:"teach", h:"The five principles",
 body:`<table class="mc"><tr><th>Principle</th><th>Meaning</th></tr>
<tr><td><b>Clarity</b></td><td>The goal is specific and measurable, with a deadline, so employees know exactly what to achieve</td></tr>
<tr><td><b>Challenge</b></td><td>The goal is difficult enough to stretch employees, but still achievable</td></tr>
<tr><td><b>Commitment</b></td><td>Employees accept and are committed to the goal, often because they helped set it</td></tr>
<tr><td><b>Feedback</b></td><td>Employees get regular information on their progress, so they can adjust their effort</td></tr>
<tr><td><b>Task complexity</b></td><td>For complex goals, employees are given enough time, training or smaller steps so they are not overwhelmed</td></tr></table>`},
{t:"mcq", id:"L11q1", q:"A manager replaces the goal “try to sell more” with “increase sales by 8% by 30 June.” Which principle has she applied?",
 opts:["Clarity","Commitment","Feedback","Task complexity"],
 a:0, fb:"The new goal is specific and measurable with a deadline: clarity."},
{t:"mcq", id:"L11q2", q:"A manager holds a meeting so staff can help set next quarter's targets. Which principle does this mainly apply?",
 opts:["Commitment","Clarity","Challenge","Task complexity"],
 a:0, fb:"Staff who help set a goal are more likely to accept it and be committed to it."},
{t:"mcq", id:"L11q3", q:"A team must build a new online ordering system, which none of them has done before. Applying task complexity, the manager should:",
 opts:["break the project into smaller goals, with training",
       "set a much harder goal so the team works more quickly",
       "remove the deadline so the team can finish whenever",
       "replace the project goal with “just do your best”"],
 a:0, fb:"Complex tasks need enough time, training or smaller steps so staff aren't overwhelmed. Removing the deadline or making the goal vague would breach clarity."},
{t:"sort", id:"L11s1", q:"Which principle is each manager applying?",
 buckets:["Clarity","Challenge","Commitment","Feedback","Task complexity"],
 items:[["Showing staff a weekly chart of progress towards the target",3],
        ["Raising the target from “easily reached” to “a real stretch”",1],
        ["Letting the team vote on which target to aim for",2],
        ["Stating the target as “30 new members by 1 March”",0],
        ["Giving extra time and training for a difficult new task",4]]},
{t:"teach", h:"Applying it, not just listing it",
 body:`<p>In 2025, students were asked how a manager could use this theory to motivate employees. Examiners noted that many students could <b>list</b> the principles, but fewer <b>explained</b> them, and many did not show a clear <b>link to motivation</b>.</p>
<p>For each principle you use: what the manager would <b>do</b> (in the case) → <b>why that motivates</b>.</p>
<p class="non">“The manager should use clarity, challenge and feedback.”</p>
<p class="goodex">“The manager should give staff fortnightly feedback on sales against the target. Seeing their progress shows staff what's working and that the goal is reachable, which keeps them motivated to put in effort.”</p>`},
{t:"mcq", id:"L11q4", q:"Which sentence best links the principle of challenge to motivation?",
 opts:["A goal that stretches staff but is achievable pushes them to find better ways to work, raising effort.",
       "Challenge is one of the five principles, along with clarity, commitment, feedback and task complexity.",
       "Challenge means the goal should be hard, and the manager should set goals that are hard to reach.",
       "The manager could set a challenging goal, such as raising the number of sales by 10% this year."],
 a:0, fb:"Only the first says why a challenging goal motivates. The others list, restate or give an example with no link to motivation."},
{t:"word", id:"L11w1", q:"The principle that goals should be difficult but achievable: ______", answers:["challenge","challenging"], fb:"Challenge."},
{t:"mcq", id:"L11q5", q:"Recall Lesson 10. Reaching a challenging goal and being praised for it mainly meets which of Maslow's needs?",
 opts:["Esteem","Safety","Physiological","Social"],
 a:0, fb:"Achievement and recognition meet esteem needs."},
{t:"write", id:"L11x1", q:"Case: <i>Sunny Side Café's sales have fallen. Its manager, Ana, tells staff to “try harder.”</i> “Describe how Ana could use Locke and Latham's Goal Setting Theory to motivate her staff.” (4 marks)",
 model:"Goal Setting Theory states that employees are motivated by specific, challenging goals. Ana could apply clarity by replacing “try harder” with a specific goal, such as raising weekly sales by 5% within two months, so staff know exactly what they're aiming for. She could gain commitment by asking staff for ideas when setting the goal, making them more likely to accept it and work towards it. She could also give weekly feedback on sales against the target, so staff can see their progress, which motivates them to keep up their effort.",
 checklist:["States the theory's core idea","Applies at least <b>two principles</b> to the café","Links each one to <b>motivation</b>","Uses case detail (the vague “try harder” goal)"]}
]},

/* ===================== LESSON 12 ===================== */
{ id:"L12", unit:"U3 AOS2", title:"Lawrence and Nohria's Four Drive Theory", mins:15, dp:"U3.2.2",
  terms:["apply"],
  steps:[
{t:"teach", h:"The big idea",
 body:`<p><b>Lawrence and Nohria's Four Drive Theory</b> states that people are motivated by <b>four basic drives</b> that all humans share. Employees are most motivated when the workplace meets <b>all four</b>.</p>
<p>Two features set it apart:</p>
<ul><li>The drives are <b>not in an order</b>, unlike Maslow's levels.</li>
<li>The drives are <b>independent</b>, so meeting one can't make up for neglecting another.</li></ul>`},
{t:"teach", h:"The four drives", body:`${DIAGRAM_DRIVES}<p class="sm muted">The drive to learn is sometimes called the drive to comprehend.</p>`},
{t:"mcq", id:"L12q1", q:"Staff become angry when promotions seem to go to the manager's friends. Which drive is not being met?",
 opts:["Drive to defend","Drive to bond","Drive to learn","Drive to acquire"],
 a:0, fb:"The drive to defend includes the desire for fairness and justice. Unfair processes provoke it."},
{t:"mcq", id:"L12q2", q:"A business sets up team projects and regular social events. Which drive does this mainly meet?",
 opts:["Drive to bond","Drive to defend","Drive to learn","Drive to acquire"],
 a:0, fb:"Building relationships and a sense of belonging meets the drive to bond."},
{t:"mcq", id:"L12q3", q:"A business gives staff a generous pay rise, but they still work alone all day and say they feel isolated and unmotivated. The Four Drive Theory explains this because:",
 opts:["meeting the drive to acquire can't make up for an unmet drive to bond",
       "staff must meet the drive to learn before the other drives can motivate",
       "pay rises meet the drive to defend, which is the least important drive",
       "the drive to acquire is only met by promotions, never by a pay rise"],
 a:0, fb:"The drives are independent and have no order. Pay meets the drive to acquire, but the unmet drive to bond still leaves staff unmotivated."},
{t:"sort", id:"L12s1", q:"Which drive does each practice mainly meet?",
 buckets:["Acquire","Bond","Learn","Defend"],
 items:[["Rotating staff through different jobs to learn new skills",2],
        ["Paying bonuses linked to performance",0],
        ["A clear, fair process for appraisals",3],
        ["Encouraging trust and teamwork across departments",1],
        ["Giving promotions with a new title and status",0],
        ["Giving staff challenging, meaningful work",2]]},
{t:"word", id:"L12w1", q:"The drive to ______ covers protecting what you have and seeking fairness.", answers:["defend"], fb:"The drive to defend."},
{t:"mcq", id:"L12q4", q:"Recall Lesson 11. Giving staff weekly progress reports on their targets applies which Goal Setting principle?",
 opts:["Feedback","Clarity","Commitment","Challenge"],
 a:0, fb:"Regular progress information is feedback."},
{t:"mcq", id:"L12q5", q:"Which statement about the Four Drive Theory is correct?",
 opts:["The four drives have no set order, and all four must be met",
       "The drive to acquire must be met before the other three drives",
       "Meeting any two of the four drives is enough to motivate staff",
       "The theory is based on goals that are set by the business manager"],
 a:0, fb:"Unlike Maslow, there is no order, and the drives are independent: all four must be met."},
{t:"write", id:"L12x1", q:"“Explain how a business could meet the drive to bond to motivate employees.” (3 marks)",
 model:"The drive to bond is the human desire to form relationships and feel a sense of belonging. A business could meet this drive by building a culture of teamwork and trust, for example by organising staff into teams for projects and holding regular team events. When employees feel they belong and are valued by their colleagues, they are more committed to the business and more motivated to put in effort.",
 checklist:["Shows what the <b>drive to bond</b> is","Gives a <b>specific action</b> the business could take","Links it to <b>motivation</b>"]}
]},

/* ===================== LESSON 13 ===================== */
{ id:"L13", unit:"U3 AOS2", title:"Comparing the motivation theories", mins:15, dp:"U3.2.2",
  terms:["compare"],
  steps:[
{t:"teach", h:"Command term: compare",
 body:`<p><b>Compare</b> means show the <b>similarities and differences</b>. Both are required.</p>
<p>The examiners suggest signposting: begin with “<b>A similarity is…</b>” and “<b>A difference is…</b>”.</p>
<p>As with <i>distinguish</i>, each difference must refer to <b>both</b> theories. Use <i>whereas</i>.</p>`},
{t:"teach", h:"The three theories side by side",
 body:`<table class="mc"><tr><th></th><th>Maslow</th><th>Locke and Latham</th><th>Lawrence and Nohria</th></tr>
<tr><td>Motivated by</td><td>Needs</td><td>Goals</td><td>Drives</td></tr>
<tr><td>Order?</td><td>Yes: lower needs first</td><td>No levels; five principles for setting goals</td><td>No: all four at once</td></tr>
<tr><td>Main manager action</td><td>Find the level reached; meet the next need</td><td>Set clear, challenging goals with feedback</td><td>Use rewards, culture, job design and fair processes to meet all four drives</td></tr></table>
<p><b>Overlaps</b> between Maslow and the Four Drives:</p>
<ul><li>social needs ↔ drive to bond</li><li>esteem (status) ↔ drive to acquire</li><li>self-actualisation ↔ drive to learn</li><li>safety ↔ drive to defend</li></ul>`},
{t:"mcq", id:"L13q1", q:"Which is a genuine <b>difference</b> between Maslow's theory and the Four Drive Theory?",
 opts:["Maslow's needs are met in order, whereas the drives have no order",
       "Maslow's theory is about needs arranged in a hierarchy of five levels",
       "Both theories are based on human needs or drives that people share",
       "The Four Drive Theory says that all four drives must be met at once"],
 a:0, fb:"Only the first refers to both theories. Two describe only one theory, and one is a similarity."},
{t:"mcq", id:"L13q2", q:"Maslow's social needs most closely match which of the four drives?",
 opts:["Drive to bond","Drive to acquire","Drive to learn","Drive to defend"],
 a:0, fb:"Both are about relationships and belonging."},
{t:"mcq", id:"L13q3", q:"Which is a genuine <b>similarity</b> between Goal Setting Theory and the Four Drive Theory?",
 opts:["Both suggest challenging work motivates employees",
       "Both say employee needs must be met in a set order",
       "Both are built around the setting of specific, measurable goals",
       "Both say motivation depends on five separate drives"],
 a:0, fb:"Goal Setting's challenge principle and the drive to learn both point to stretching, meaningful work. The other statements are false for one or both theories."},
{t:"sort", id:"L13s1", q:"Which theory does each statement describe?",
 buckets:["Maslow","Locke and Latham","Four Drive","All three"],
 items:[["Has five levels, met from the bottom up",0],
        ["Its principles include clarity and feedback",1],
        ["Meeting one drive can't make up for another",2],
        ["Explains what motivates employees",3],
        ["A satisfied need no longer motivates",0],
        ["Uses specific, challenging targets",1]]},
{t:"mcq", id:"L13q4", q:"A student's “compare” answer gives two clear differences between Maslow and Goal Setting Theory, and nothing else. What is missing?",
 opts:["At least one similarity between the two theories",
       "A full definition of every level in Maslow's theory",
       "A judgement about which of the theories is better",
       "A list of the five principles of Goal Setting Theory"],
 a:0, fb:"<i>Compare</i> needs similarities and differences. A judgement would be needed for <i>evaluate</i>, not compare."},
{t:"word", id:"L13w1", q:"<i>Compare</i> requires both similarities and ______.", answers:["differences","difference"], fb:"Similarities and differences."},
{t:"mcq", id:"L13q5", q:"Recall Lesson 8. Which command term needs only differences, with every point referring to both things?",
 opts:["Distinguish","Compare","Evaluate","Demonstrate"],
 a:0, fb:"<i>Distinguish</i> asks for differences only. <i>Compare</i> needs similarities too."},
{t:"write", id:"L13x1", q:"“Compare Maslow's Hierarchy of Needs and Lawrence and Nohria's Four Drive Theory.” (4 marks)",
 model:"A similarity is that both theories explain motivation in terms of things all people share: Maslow's needs and Lawrence and Nohria's drives. They also overlap, as Maslow's social needs are similar to the drive to bond. A difference is that Maslow's needs are arranged in a hierarchy and must be met in order from the bottom up, whereas the four drives have no order and must all be met at the same time. Another difference is that, under Maslow, a satisfied need no longer motivates, whereas the Four Drive Theory says the drives are independent, so meeting one can't make up for neglecting another.",
 checklist:["At least one <b>similarity</b>, signposted","At least one <b>difference</b>, signposted","Every difference refers to <b>both</b> theories (<i>whereas</i>)"]}
]},

/* ===================== LESSON 14 ===================== */
{ id:"L14", unit:"U3 AOS2", title:"Motivation strategies: pay, promotion, training", mins:15, dp:"U3.2.3–4",
  terms:["discuss"],
  steps:[
{t:"teach", h:"Theories vs strategies",
 body:`<p>A <b>theory</b> explains <i>why</i> people are motivated. A <b>strategy</b> is a specific <i>action</i> a business takes to motivate employees.</p>
<p>The study design names five motivation strategies. This lesson covers three: <b>performance-related pay</b>, <b>career advancement</b> and <b>investment in training</b>. The other two (support and sanction) come next lesson.</p>
<p class="contrast">Examiners have asked students to be clear about what counts as a <b>strategy</b>, as distinct from a <b>skill</b> or a <b>style</b>. “Delegation” is a skill; “consultative” is a style; “career advancement” is a strategy.</p>`},
{t:"teach", h:"Performance-related pay",
 body:`<p><b>Performance-related pay (PRP)</b> is a financial reward (a bonus, commission or pay rise) given to employees who meet or exceed pre-set targets.</p>
<table class="mc"><tr><th>Advantages</th><th>Disadvantages</th></tr>
<tr><td>Rewards the best performers, not everyone equally</td><td>Can create unhealthy competition between employees instead of teamwork</td></tr>
<tr><td>Links employee effort to the business's goals</td><td>Can cause stress, or a focus on short-term targets at the expense of quality</td></tr>
<tr><td>Creates an incentive to be productive and innovative</td><td>Costs money and takes administration to measure performance fairly</td></tr></table>
<p>Links to theory: meets the <b>drive to acquire</b>; can meet <b>esteem</b> needs.</p>`},
{t:"mcq", id:"L14q1", q:"Real estate agents earn commission on every house they sell. Which strategy is this?",
 opts:["Performance-related pay","Career advancement","Investment in training","Support strategy"],
 a:0, fb:"A financial reward tied to performance (sales) is PRP."},
{t:"teach", h:"Career advancement",
 body:`<p><b>Career advancement</b> is giving employees the opportunity to be promoted to a higher position, with more responsibility, status and usually more pay.</p>
<table class="mc"><tr><th>Advantages</th><th>Disadvantages</th></tr>
<tr><td>Motivates over the long term, as staff work towards promotion</td><td>Positions are limited, so staff who miss out may lose motivation</td></tr>
<tr><td>Keeps skilled staff in the business, reducing turnover</td><td>A good worker may not have the skills to be a good manager</td></tr>
<tr><td>Staff promoted from within already know the business</td><td>Can seem unfair if the selection process isn't transparent</td></tr></table>
<p>Links to theory: <b>esteem</b> and <b>self-actualisation</b>; the drive to <b>acquire</b> (status).</p>`},
{t:"teach", h:"Investment in training",
 body:`<p><b>Investment in training</b> is spending on improving employees' skills and knowledge.</p>
<table class="mc"><tr><th>Advantages</th><th>Disadvantages</th></tr>
<tr><td>Staff feel valued and more confident, lifting motivation</td><td>Costs money, plus lost output while staff are training</td></tr>
<tr><td>More skilled staff make fewer errors, improving efficiency</td><td>Trained staff may leave for competitors, taking the investment with them</td></tr>
<tr><td>Prepares staff for promotion and future change</td><td>Training that isn't relevant to the job may not motivate</td></tr></table>
<p>Links to theory: meets the <b>drive to learn</b>; <b>self-actualisation</b>.</p>`},
{t:"mcq", id:"L14q2", q:"Which is a disadvantage of <b>career advancement</b> as a motivation strategy?",
 opts:["Staff who miss out on limited positions may lose motivation",
       "Staff may leave for competitors once they have been trained",
       "It encourages staff to compete for bonuses, not cooperate",
       "It only motivates staff at the bottom of Maslow's hierarchy"],
 a:0, fb:"Promotions are limited. Leaving after training is a training disadvantage, and competing for bonuses is a PRP disadvantage."},
{t:"mcq", id:"L14q3", q:"Which strategy most directly meets the drive to learn?",
 opts:["Investment in training","Performance-related pay","Sanction strategies","Commission on sales"],
 a:0, fb:"Training satisfies the drive to learn and master new things."},
{t:"sort", id:"L14s1", q:"Which strategy does each statement describe?",
 buckets:["Performance-related pay","Career advancement","Investment in training"],
 items:[["A bonus for staff who beat their sales target",0],
        ["Promoting a team member to supervisor",1],
        ["Paying for staff to complete a forklift licence",2],
        ["Trained staff may be poached by competitors",2],
        ["Can lead to unhealthy competition between staff",0],
        ["Staff passed over may feel resentful",1]]},
{t:"teach", h:"Discussing a strategy",
 body:`<p><b>Discuss</b> means give advantages and disadvantages. The 2025 report adds three warnings about discussing a motivation strategy:</p>
<ol><li>The words “<b>as a motivation strategy</b>” matter. Show how it affects motivation, not just cost or efficiency.</li>
<li><b>Don't double dip.</b> “It works in the short term” followed by “it doesn't work in the long term” is the same point reversed.</li>
<li>If there's a case, <b>link to it</b>.</li></ol>`},
{t:"mcq", id:"L14q4", q:"A student discussing PRP writes: “An advantage is that it motivates staff in the short term. A disadvantage is that it does not motivate staff in the long term.” What is wrong?",
 opts:["The disadvantage reverses the advantage: double dipping",
       "Performance-related pay does not motivate staff at any time",
       "Discuss questions require a final judgement at the end",
       "Advantages and disadvantages must never mention motivation"],
 a:0, fb:"The examiners say this approach can't earn more than half the marks. A different disadvantage might be unhealthy competition between staff."},
{t:"word", id:"L14w1", q:"A promotion to a higher position is an example of career ______.", answers:["advancement"], fb:"Career advancement."},
{t:"mcq", id:"L14q5", q:"Recall Lesson 12. Which drive does performance-related pay mainly meet?",
 opts:["Drive to acquire","Drive to bond","Drive to learn","Drive to defend"],
 a:0, fb:"Gaining money and rewards meets the drive to acquire."},
{t:"write", id:"L14x1", q:"Case: <i>Bright Sparks Electrical wants to keep its apprentices motivated.</i> “Discuss investment in training as a motivation strategy for Bright Sparks.” (4 marks)",
 model:"One advantage of investment in training is that the apprentices gain new skills, such as solar installation, which makes them feel valued and more confident; this meets their drive to learn and motivates them to put in more effort. Another advantage is that better-trained apprentices make fewer errors, so they gain recognition from supervisors, which further lifts motivation. However, one disadvantage is that training is costly for Bright Sparks, both in fees and lost work time. Another disadvantage is that once trained, apprentices may be attracted to competitors offering higher pay, so Bright Sparks loses its investment.",
 checklist:["At least one <b>advantage</b>, linked to <b>motivation</b>","At least one <b>genuinely different</b> disadvantage (no double dipping)","Links to <b>Bright Sparks</b> (apprentices, electrical work)"]}
]},

/* ===================== LESSON 15 ===================== */
{ id:"L15", unit:"U3 AOS2", title:"Support, sanctions, and short vs long term", mins:15, dp:"U3.2.3–4",
  terms:["propose","justify"],
  steps:[
{t:"teach", h:"Support strategies",
 body:`<p><b>Support strategies</b> provide employees with help for work-related or personal issues that may be affecting their motivation or performance. Examples include mentoring, counselling or an employee assistance program, and flexible work arrangements.</p>
<table class="mc"><tr><th>Advantages</th><th>Disadvantages</th></tr>
<tr><td>Staff feel cared for, building loyalty and long-term motivation</td><td>Costs money and management time</td></tr>
<tr><td>Helps staff overcome problems before performance falls</td><td>Benefits are hard to measure</td></tr></table>
<p>Links to theory: <b>safety</b> and <b>social</b> needs; the drive to <b>bond</b>.</p>`},
{t:"teach", h:"Sanction strategies",
 body:`<p><b>Sanction strategies</b> use negative consequences when employees do not meet expected standards: for example, formal warnings, closer supervision, losing a bonus, demotion or, as a last resort, dismissal. Sanctions must follow legal requirements and fair processes.</p>
<table class="mc"><tr><th>Advantages</th><th>Disadvantages</th></tr>
<tr><td>Can bring quick compliance with standards</td><td>Motivation is based on fear, so it rarely lasts</td></tr>
<tr><td>Makes clear what behaviour is unacceptable</td><td>Can damage morale, trust and the corporate culture</td></tr></table>
<p>Links to theory: threatens <b>safety</b> needs; unfair sanctions trigger the drive to <b>defend</b>.</p>`},
{t:"mcq", id:"L15q1", q:"A manager gives an employee who is repeatedly late a formal written warning. Which strategy is this?",
 opts:["Sanction strategy","Support strategy","Career advancement","Performance-related pay"],
 a:0, fb:"A negative consequence for not meeting standards is a sanction."},
{t:"mcq", id:"L15q2", q:"An employee's work has slipped since a family illness. The business offers free confidential counselling and a temporary flexible roster. Which strategy is this?",
 opts:["Support strategy","Sanction strategy","Investment in training","Career advancement"],
 a:0, fb:"Help with a personal issue affecting performance is a support strategy."},
{t:"teach", h:"Short-term vs long-term motivation",
 body:`<p>The study design asks about the effect of strategies on <b>short-</b> and <b>long-term</b> motivation. As a general tendency:</p>
<table class="mc"><tr><th>Mainly short-term</th><th>More long-term</th></tr>
<tr><td><b>Performance-related pay</b>: effort rises for the bonus, but may fade once it's paid or expected</td><td><b>Career advancement</b>: staff work towards promotion over years</td></tr>
<tr><td><b>Sanctions</b>: quick compliance, but fear doesn't build lasting motivation</td><td><b>Investment in training</b>: builds skills and confidence over time</td></tr>
<tr><td></td><td><b>Support strategies</b>: build loyalty and trust</td></tr></table>
<p class="sm muted">These are tendencies, not rules. Explain <i>why</i> in each case.</p>`},
{t:"mcq", id:"L15q3", q:"Why are sanction strategies usually seen as motivating only in the short term?",
 opts:["Staff comply out of fear, which tends to damage morale and trust over time",
       "Sanctions can only legally be used for the first few months of employment",
       "Staff must be promoted after a sanction, which ends the sanction's effect",
       "Sanctions meet staff's need for self-actualisation, which is soon satisfied"],
 a:0, fb:"Fear can bring quick compliance, but it erodes morale and trust, so the effect fades."},
{t:"sort", id:"L15s1", q:"Mainly short-term or more long-term motivation?",
 buckets:["Mainly short-term","More long-term"],
 items:[["A one-off bonus for hitting this month's target",0],
        ["A clear pathway to promotion over several years",1],
        ["A warning that pay will be docked if targets are missed",0],
        ["Ongoing mentoring for new staff",1],
        ["Funding staff to complete a diploma",1]]},
{t:"teach", h:"Command terms: propose and justify",
 body:`<p><b>Propose</b> means put forward a strategy <b>and show what it would involve</b>. The 2025 report says naming a strategy is not enough.</p>
<p class="non">“They should use training.”</p>
<p class="goodex">“They should fund an off-site barista course for all new staff during their first month.”</p>
<p><b>Justify</b> means give <b>reasons</b> why it is a good choice: its benefits, using evidence from the case. It is <b>not</b> strengths and weaknesses, and it is not a description of a process.</p>`},
{t:"mcq", id:"L15q4", q:"“Propose and justify one motivation strategy for a café whose experienced staff feel stuck in the same roles.” Which response best fits?",
 opts:["Career advancement: create a shift supervisor role open to staff. It gives them a goal and more status, so they'll be motivated to improve.",
       "Career advancement would motivate the staff at the café. It has both advantages and disadvantages, which the owner should consider carefully.",
       "Career advancement is when employees are promoted to a higher position in the business, with more responsibility, status and pay than before.",
       "Performance-related pay: give a bonus if sales rise. However it might create competition between staff, which could harm the café's culture."],
 a:0, fb:"Only the first proposes a concrete version of the strategy and justifies it with reasons linked to the case (staff feeling stuck). One names it without detail; one only defines it; one gives a weakness instead of justifying."},
{t:"word", id:"L15w1", q:"Mentoring and counselling are examples of ______ strategies.", answers:["support"], fb:"Support strategies."},
{t:"mcq", id:"L15q5", q:"Recall Lesson 14. Which strategy carries the risk that newly skilled staff are poached by competitors?",
 opts:["Investment in training","Performance-related pay","Sanction strategies","Support strategies"],
 a:0, fb:"Training raises staff's value to other employers."},
{t:"write", id:"L15x1", q:"Case: <i>At Harbour Hotel, staff turnover is high and exit interviews show staff felt unsupported during stressful busy seasons.</i> “Propose and justify one motivation strategy for Harbour Hotel.” (4 marks)",
 model:"Harbour Hotel should introduce a support strategy: an employee assistance program offering free, confidential counselling, plus a mentor for each staff member during the busy season. This is justified because exit interviews show staff left because they felt unsupported, so it addresses the actual cause of turnover. Staff who feel cared for are more loyal and motivated over the long term, so fewer would resign. Lower turnover would reduce the hotel's recruitment and training costs, helping it to make a profit.",
 checklist:["<b>Proposes</b> a strategy and says what it would <b>involve</b>","<b>Justifies</b> with reasons and benefits, not weaknesses","Uses <b>case evidence</b> (exit interviews, busy seasons)","Links to <b>motivation</b> and, ideally, an objective"]}
]},

/* ===================== LESSON 16 ===================== */
{ id:"L16", unit:"U3 AOS2", title:"Training: on-the-job and off-the-job", mins:15, dp:"U3.2.5",
  terms:["discuss (with a case)"],
  steps:[
{t:"teach", h:"Two training options",
 body:`<p><b>On-the-job training</b> takes place <b>at the workplace, while the employee is doing the job</b>, usually guided by an experienced employee or supervisor. Examples: shadowing a colleague, coaching, job rotation, an apprenticeship's workplace component.</p>
<p><b>Off-the-job training</b> takes place <b>away from the employee's normal work</b>, usually run by specialist trainers. Examples: a TAFE or university course, an external workshop, a conference, an online course done away from normal duties.</p>
<p class="contrast"><b>The one question that sorts them:</b> is the employee learning <i>while doing their actual job</i>, or <i>away from it</i>?</p>`},
{t:"mcq", id:"L16q1", q:"A new barista spends her first week making coffees for customers alongside the head barista, who corrects her technique. This is:",
 opts:["On-the-job training","Off-the-job training","Performance appraisal","Employee observation"],
 a:0, fb:"She learns at the workplace while doing the job, guided by an experienced colleague."},
{t:"mcq", id:"L16q2", q:"A bank sends its loan officers to a two-day external course on new lending laws. This is:",
 opts:["Off-the-job training","On-the-job training","Career advancement","Management by objectives"],
 a:0, fb:"The training is away from their normal work and run by external trainers."},
{t:"teach", h:"Advantages and disadvantages",
 body:`<table class="mc"><tr><th></th><th>On-the-job</th><th>Off-the-job</th></tr>
<tr><td><b>Advantages</b></td><td>Directly relevant: learned with the actual equipment and workplace<br><br>Usually cheaper; the employee still produces some output</td><td>Specialist trainers with expert knowledge<br><br>Free of workplace distractions<br><br>Can bring in new ideas from outside the business</td></tr>
<tr><td><b>Disadvantages</b></td><td>Workplace distractions can interrupt learning<br><br>The trainer may not be a skilled teacher and may pass on bad habits</td><td>More expensive: fees, travel, and lost work time<br><br>May be general, not tailored to this business's equipment or methods</td></tr></table>`},
{t:"mcq", id:"L16q3", q:"Which is a disadvantage of <b>on-the-job</b> training?",
 opts:["The trainer may not be a skilled teacher and may pass on bad habits",
       "Course fees and travel make it more expensive than other options",
       "The content may be too general for the business's own equipment",
       "Staff are away from the workplace and produce no output at all"],
 a:0, fb:"Expense, general content and time away from the workplace are disadvantages of off-the-job training."},
{t:"sort", id:"L16s1", q:"Which training option does each statement describe?",
 buckets:["On-the-job","Off-the-job"],
 items:[["Learned on the exact machines the employee will use",0],
        ["Run by specialist trainers at a training college",1],
        ["Learning may be interrupted by customers or phone calls",0],
        ["Course fees and travel add to the cost",1],
        ["Exposes staff to new ideas from other businesses",1],
        ["An experienced worker shows a new worker the ropes",0]]},
{t:"teach", h:"Discussing training with a case",
 body:`<p>In 2024, students were asked to discuss on-the-job training for a rock-climbing centre. The examiners reported:</p>
<ul><li>A definition of on-the-job training wasn't needed. Use the marks on the discussion.</li>
<li>Some students wrote a <b>justification</b> (only benefits) instead of a <b>discussion</b> (advantages <i>and</i> disadvantages).</li>
<li>A judgement wasn't required.</li>
<li>The most common error was <b>not linking to the case</b>.</li></ul>
<p>Strong answers used case details: training staff on the centre's own harnesses made the training relevant and improved safety.</p>`},
{t:"mcq", id:"L16q4", q:"Case: <i>a small florist plans on-the-job training for new staff.</i> Which is the best <b>case-linked</b> advantage?",
 opts:["New staff learn with the shop's own flowers and tools, so skills transfer straight to customer orders.",
       "On-the-job training takes place at the workplace while the employee is doing their usual job with guidance.",
       "On-the-job training is usually cheaper than off-the-job training for most businesses in most industries.",
       "On-the-job training is a training option, and the other training option is called off-the-job training."],
 a:0, fb:"Only the first ties the advantage to the florist's work. One defines the term (not needed); one is general; one just classifies."},
{t:"word", id:"L16w1", q:"Training at a TAFE college, away from normal duties, is ______-the-job training.", answers:["off"], fb:"Off-the-job training."},
{t:"mcq", id:"L16q5", q:"Recall Lesson 15. A student answering “discuss” gives only benefits of on-the-job training. What has the student actually written?",
 opts:["A justification, not a discussion","An evaluation, not a discussion","A comparison, not a discussion","A definition, not a discussion"],
 a:0, fb:"Only benefits is closer to <i>justify</i>. <i>Discuss</i> needs advantages and disadvantages."},
{t:"write", id:"L16x1", q:"Case: <i>Peak Physio has bought a new ultrasound machine and needs its physiotherapists to learn to use it.</i> “Discuss the use of off-the-job training at Peak Physio.” (4 marks)",
 model:"An advantage of off-the-job training is that Peak Physio's physiotherapists could be taught by specialist trainers from the machine's supplier, who have expert knowledge of how to use it safely. Another advantage is that training away from the clinic avoids interruptions from patients, so staff can focus on learning. However, a disadvantage is the cost: Peak Physio must pay course fees and lose income while physiotherapists are not seeing patients. Another disadvantage is that a general course may not show how the machine fits into Peak Physio's own treatment routines.",
 checklist:["At least one <b>advantage</b>","At least one <b>different</b> disadvantage","Each point linked to <b>Peak Physio</b> (the machine, the physios, patients)","No definition or judgement needed"]}
]},

/* ===================== LESSON 17 ===================== */
{ id:"L17", unit:"U3 AOS2", title:"Performance management", mins:15, dp:"U3.2.6",
  terms:["explain (two sets of objectives)"],
  steps:[
{t:"teach", h:"What performance management is",
 body:`<p><b>Performance management</b> is the process of setting goals for employees, monitoring how well they are working towards them, and giving feedback and support to improve.</p>
<p>The study design stresses that it aims to achieve <b>both</b>:</p>
<ul><li><b>business objectives</b> (e.g. efficiency, profit), and</li>
<li><b>employee objectives</b> (e.g. developing skills, earning promotion, receiving recognition, a pay rise).</li></ul>
<p>The study design names four strategies.</p>`},
{t:"teach", h:"Management by objectives and appraisals",
 body:`<p><b>Management by objectives (MBO):</b> the manager and employee <b>agree together</b> on specific goals for the employee that support the business's objectives, then review progress and results at the end of the period.</p>
<p><b>Appraisals:</b> a <b>formal, periodic review</b> (often yearly) of an employee's performance, usually by a manager, measured against set criteria or goals. It often includes an interview and leads to feedback, training plans, or decisions about pay and promotion.</p>
<p class="contrast"><b>Minimal contrast:</b> MBO is about <i>agreeing goals</i> at the start and reviewing them; an appraisal is a <i>formal assessment</i> of performance, which can be against MBO goals or other criteria.</p>`},
{t:"teach", h:"Self-evaluation and employee observation",
 body:`<p><b>Self-evaluation:</b> the employee <b>assesses their own performance</b>, often against set criteria, identifying strengths and areas to improve. It is often used alongside an appraisal.</p>
<p><b>Employee observation:</b> a manager or supervisor <b>watches the employee at work</b> to assess how well they carry out tasks.</p>
<table class="mc"><tr><th>Strategy</th><th>Main advantage</th><th>Main disadvantage</th></tr>
<tr><td>MBO</td><td>Employees help set goals, so they're committed to them</td><td>Time-consuming; goals can be hard to agree</td></tr>
<tr><td>Appraisals</td><td>Formal record; links performance to training, pay and promotion</td><td>Can be stressful; open to manager bias</td></tr>
<tr><td>Self-evaluation</td><td>Employees reflect and take ownership of improvement</td><td>Employees may rate themselves too high or too low</td></tr>
<tr><td>Employee observation</td><td>Manager sees the actual work, not just results</td><td>Staff may act differently when watched</td></tr></table>`},
{t:"mcq", id:"L17q1", q:"A manager and a sales rep agree that the rep will sign up 20 new clients by June, supporting the business's growth target. Progress is checked monthly. Which strategy is this?",
 opts:["Management by objectives","Employee observation","Performance appraisal","Off-the-job training"],
 a:0, fb:"Goals agreed jointly, linked to business objectives, then reviewed: MBO."},
{t:"mcq", id:"L17q2", q:"A supervisor stands beside a new checkout operator for an hour, noting how she greets customers and handles payments. Which strategy is this?",
 opts:["Employee observation","Management by objectives","Self-evaluation","On-the-job training"],
 a:0, fb:"The supervisor is watching to assess performance. On-the-job training would involve teaching her."},
{t:"mcq", id:"L17q3", q:"Which is the main weakness of <b>self-evaluation</b>?",
 opts:["Employees may rate their own performance inaccurately",
       "Staff may behave differently while being watched",
       "Goals agreed with the manager take a long time to set",
       "It needs a specialist trainer from outside the business"],
 a:0, fb:"Self-assessment can be over- or under-generous. Changed behaviour when watched is a weakness of observation."},
{t:"sort", id:"L17s1", q:"Which performance management strategy?",
 buckets:["MBO","Appraisal","Self-evaluation","Observation"],
 items:[["The employee completes a form rating their own work",2],
        ["A formal annual review meeting with the manager",1],
        ["Manager and employee jointly agree targets for the year",0],
        ["A team leader watches a nurse administer medication",3],
        ["Staff may act differently while being watched",3],
        ["Can be open to bias from the reviewing manager",1]]},
{t:"teach", h:"Both sets of objectives",
 body:`<p>A strong answer shows how a strategy serves <b>both</b> the business and the employee.</p>
<p class="goodex"><b>Example (appraisal):</b> The appraisal identifies that a mechanic needs training in electric vehicles. The business gains a more skilled workforce and fewer repair errors (<b>efficiency</b>). The mechanic gains new skills and a stronger case for <b>promotion</b> (an employee objective).</p>
<p class="non"><b>Incomplete:</b> “Appraisals help the business achieve its objectives.” (Which objective? How? And what about the employee?)</p>`},
{t:"mcq", id:"L17q4", q:"Which response best shows how MBO serves <b>both</b> business and employee objectives?",
 opts:["Agreed goals align staff effort with sales targets, lifting profit; staff who meet them earn recognition and promotion.",
       "MBO is a strategy where the manager and employee agree on goals together and then review progress throughout the year.",
       "MBO helps the business to achieve all of its objectives, because employees will work harder when they have clear goals.",
       "MBO helps employees achieve their own objectives, because they feel more involved in setting the goals for their own job."],
 a:0, fb:"Only the first names a business objective and an employee objective, with a link for each."},
{t:"word", id:"L17w1", q:"A formal, periodic review of an employee's performance is an ______.", answers:["appraisal","appraisals","performance appraisal"], fb:"An appraisal."},
{t:"mcq", id:"L17q5", q:"Recall Lesson 11. MBO, where goals are agreed with the employee, most closely applies which Goal Setting principle?",
 opts:["Commitment","Task complexity","Challenge","Clarity"],
 a:0, fb:"Involving employees in setting goals builds commitment to them."},
{t:"write", id:"L17x1", q:"Case: <i>Coastal Cabins' managers want to improve guest service from its cleaning staff.</i> “Explain how employee observation could help Coastal Cabins achieve <b>both</b> business and employee objectives.” (4 marks)",
 model:"Employee observation involves a supervisor watching cleaners as they prepare cabins to assess how well they carry out their tasks. The supervisor could identify cleaners who miss steps, such as restocking supplies, and give immediate feedback. This would raise the standard of cabin preparation, reducing guest complaints and repeat visits, helping Coastal Cabins achieve its objective of improving effectiveness. For employees, the observation identifies their strengths and the skills they need to develop, helping them achieve their objective of improving their skills and earning recognition or promotion.",
 checklist:["Shows what <b>employee observation</b> is","Names a <b>business</b> objective and shows how it's achieved","Names an <b>employee</b> objective and shows how it's achieved","Links to <b>Coastal Cabins</b>"]}
]},

/* ===================== LESSON 18 ===================== */
{ id:"L18", unit:"U3 AOS2", title:"Termination: four ways employment ends", mins:15, dp:"U3.2.7",
  terms:["distinguish","outline"],
  steps:[
{t:"teach", h:"Termination management",
 body:`<p><b>Termination</b> is the end of an employee's employment with a business. <b>Termination management</b> is handling that ending properly: legally, fairly and with consideration for the people involved.</p>
<p>The study design names four types. The first split is <b>who starts it</b>:</p>${DIAGRAM_TERM}`},
{t:"teach", h:"The employee chooses",
 body:`<p><b>Resignation:</b> the employee <b>voluntarily</b> ends their employment, usually to take another job, study or travel. They are normally expected to give the notice required by their employment arrangements.</p>
<p><b>Retirement:</b> the employee <b>voluntarily</b> ends their employment, usually to <b>leave the workforce altogether</b>, often near the end of their working life.</p>
<p class="contrast"><b>Minimal contrast:</b> both are voluntary. A person who resigns usually keeps working elsewhere; a person who retires usually leaves the workforce entirely.</p>`},
{t:"teach", h:"The business decides",
 body:`<p><b>Redundancy:</b> the employee's employment is ended because the business <b>no longer needs the job to be done by anyone</b>, for example because of new technology, falling sales, restructuring or closing a site. It is usually involuntary, though some businesses offer <i>voluntary</i> redundancy.</p>
<p><b>Dismissal:</b> the business ends the employee's employment because of something about <b>the employee</b>: poor performance or misconduct. It must follow a fair process (usually warnings and a chance to improve). Serious misconduct, such as theft or violence, can lead to <b>summary dismissal</b> (immediate, without notice).</p>
<p class="contrast"><b>Redundancy:</b> the job goes. <b>Dismissal:</b> the person goes.</p>`},
{t:"mcq", id:"L18q1", q:"A bank closes five regional branches and ends the employment of the tellers who worked there. This is:",
 opts:["Redundancy","Dismissal","Resignation","Retirement"],
 a:0, fb:"The jobs no longer exist. Nothing about the tellers' performance or conduct caused it."},
{t:"mcq", id:"L18q2", q:"After three written warnings about repeated lateness, an employee's employment is ended. This is:",
 opts:["Dismissal","Redundancy","Resignation","Retirement"],
 a:0, fb:"The employment ended because of the employee's conduct, after a fair process: dismissal."},
{t:"sort", id:"L18s1", q:"Which type of termination?",
 buckets:["Resignation","Retirement","Redundancy","Dismissal"],
 items:[["A 66-year-old leaves work to enjoy life without paid work",1],
        ["A chef leaves to take a job at another restaurant",0],
        ["A warehouse worker's role is replaced by robots",2],
        ["An employee caught stealing stock is let go immediately",3],
        ["A factory closes because demand has collapsed",2]]},
{t:"teach", h:"Distinguishing two types",
 body:`<p>In 2025, students were asked for one difference between retirement and redundancy (2 marks). The examiners noted:</p>
<ul><li>“A difference is that retirement is voluntary” describes only <b>one</b> term, so it is not a difference.</li>
<li>Use the <b>technical terms</b> of the study (dismissal, resignation), not informal words like “fired”.</li>
<li>Long definitions without a clear difference earned at most one mark.</li></ul>
<p class="goodex">“Retirement is voluntary and chosen by the employee, whereas redundancy is usually involuntary and decided by the business because the job is no longer needed.”</p>`},
{t:"mcq", id:"L18q3", q:"“Outline one difference between resignation and dismissal.” (2 marks) Which response is best?",
 opts:["Resignation is the employee's voluntary choice to leave, whereas dismissal is the business's decision because of the employee's conduct or performance.",
       "Dismissal is when an employee is fired from their job by their employer, for example because they have stolen money or been repeatedly late to work.",
       "A difference is that resignation is voluntary, because the employee is the one who chooses to end their employment and leave the business for good.",
       "Resignation and dismissal are both types of termination, and in both of them the employee stops working for the business on a particular date."],
 a:0, fb:"Only the first refers to both terms in one difference, using technical language. One uses informal language and covers one term; one covers only one term; one is a similarity."},
{t:"word", id:"L18w1", q:"Immediate dismissal without notice for serious misconduct is ______ dismissal.", answers:["summary"], fb:"Summary dismissal."},
{t:"mcq", id:"L18q4", q:"Recall Lesson 15. Which motivation strategy can, as a last resort, lead to dismissal?",
 opts:["Sanction strategies","Support strategies","Career advancement","Investment in training"],
 a:0, fb:"Sanctions are negative consequences for not meeting standards; dismissal is the most serious."},
{t:"write", id:"L18x1", q:"“Distinguish between redundancy and dismissal.” (3 marks)",
 model:"Redundancy occurs when the business no longer needs the job to be done by anyone, for example because of new technology or restructuring, whereas dismissal occurs because of the employee themselves, such as poor performance or misconduct. In redundancy the position disappears, whereas in dismissal the position usually remains and may be filled by someone else. Redundancy usually entitles the employee to redundancy pay, whereas a dismissed employee does not receive redundancy pay.",
 checklist:["Every difference refers to <b>both</b> terms (<i>whereas</i>)","Uses technical language, not “fired” or “sacked”","At least two clear differences for 3 marks"]}
]},

/* ===================== LESSON 19 ===================== */
{ id:"L19", unit:"U3 AOS2", title:"Entitlement and transition considerations", mins:15, dp:"U3.2.7",
  terms:["compare"],
  steps:[
{t:"teach", h:"Entitlement considerations",
 body:`<p><b>Entitlement considerations</b> are the payments and benefits an employee is <b>legally owed</b> when their employment ends. Minimums are set by the <b>National Employment Standards (NES)</b>, the employee's award or agreement, and other laws (e.g. long service leave).</p>
<p>Depending on the type of termination, entitlements can include:</p>
<ul><li>outstanding wages</li><li>pay for <b>accrued but untaken annual leave</b></li><li><b>long service leave</b> owed</li><li><b>notice</b>, or pay instead of notice</li><li><b>redundancy pay</b> (for redundancy, based on years of service)</li></ul>
<p class="non"><b>Common error flagged by the examiners:</b> personal (sick) leave is <b>not</b> paid out when an employee leaves.</p>`},
{t:"mcq", id:"L19q1", q:"An employee is made redundant with 6 days of untaken annual leave and 9 days of untaken sick leave. Which will she be paid out?",
 opts:["The annual leave only","The sick leave only","Both types of leave","Neither type of leave"],
 a:0, fb:"Accrued annual leave is paid out on termination; personal (sick) leave is not."},
{t:"mcq", id:"L19q2", q:"Which entitlement applies to redundancy but <b>not</b> to retirement?",
 opts:["Redundancy pay","Outstanding wages","Accrued annual leave","Long service leave owed"],
 a:0, fb:"Redundancy pay compensates for losing a job the business no longer needs. A retiring employee isn't entitled to it."},
{t:"teach", h:"Transition considerations",
 body:`<p><b>Transition considerations</b> are the support a business gives departing employees to help them <b>move on</b> to their next stage: a new job, or retirement.</p>
<p>Examples: <b>outplacement services</b> such as career counselling, résumé-writing and interview-skills workshops; references; time off to attend job interviews; financial-planning advice for retirees; counselling.</p>
<p>Most transition support goes <b>beyond legal requirements</b>. It is often a matter of <b>corporate social responsibility</b>, and it protects the business's reputation and the morale of the staff who remain.</p>`},
{t:"sort", id:"L19s1", q:"Entitlement or transition consideration?",
 buckets:["Entitlement","Transition"],
 items:[["Pay for untaken annual leave",0],
        ["A résumé-writing workshop",1],
        ["Redundancy pay based on years of service",0],
        ["Career counselling with an outplacement firm",1],
        ["Pay instead of notice",0],
        ["Financial-planning advice for a retiring employee",1]]},
{t:"teach", h:"Comparing the two",
 body:`<p>The 2023 exam asked students to <b>compare</b> entitlement and transition considerations. Examiners accepted points such as:</p>
<p><b>Similarities</b></p>
<ul><li>Both are part of the termination process</li><li>Both can add to the business's labour costs</li><li>Both may be built into a redundancy package</li><li>Both may involve unions</li></ul>
<p><b>Differences</b></p>
<ul><li>Entitlements are <b>legal obligations</b>, whereas transition support is usually <b>voluntary</b></li>
<li>Entitlements are mainly <b>payments</b> (leave, notice, redundancy pay), whereas transition is mainly <b>support services</b> (workshops, counselling)</li>
<li>Transition reflects <b>CSR</b>, whereas entitlements are about meeting <b>legal minimums</b></li></ul>
<p>Defining the two terms is not enough. Signpost: “A similarity is… A difference is…”</p>`},
{t:"mcq", id:"L19q3", q:"Which is a genuine <b>difference</b> between entitlement and transition considerations?",
 opts:["Entitlements are legally required, whereas transition support usually isn't",
       "Both of them add to the costs of the business when an employee's employment ends",
       "Transition considerations include outplacement services such as career counselling",
       "Entitlement considerations include pay for any untaken annual or long service leave"],
 a:0, fb:"Only the first contrasts both terms. One is a similarity; the others describe just one term."},
{t:"mcq", id:"L19q4", q:"Which is a genuine <b>similarity</b> between entitlement and transition considerations?",
 opts:["Both can be included in a redundancy package","Both are minimum standards set out in the NES","Both are services that support job seeking","Both must be provided to employees by law"],
 a:0, fb:"Both may be part of a redundancy package. Only entitlements are legal minimums; only transition involves support services."},
{t:"word", id:"L19w1", q:"Career counselling and résumé workshops for departing staff are called ______ services.", answers:["outplacement"], fb:"Outplacement services."},
{t:"mcq", id:"L19q5", q:"Recall Lesson 18. Which type of termination normally comes with redundancy pay?",
 opts:["Redundancy","Retirement","Resignation","Dismissal"],
 a:0, fb:"Redundancy pay compensates employees whose job is no longer needed."},
{t:"write", id:"L19x1", q:"Case: <i>Riverbend Printing is closing its factory, making 40 staff redundant.</i> “Compare entitlement and transition considerations for Riverbend Printing.” (4 marks)",
 model:"A similarity is that both are part of managing the termination of the 40 redundant staff at Riverbend Printing, and both add to its costs at a time when the factory is closing. A difference is that entitlements are legal obligations, such as paying each employee's accrued annual leave, notice and redundancy pay, whereas transition considerations are usually voluntary. Another difference is that entitlements are mainly payments, whereas transition considerations are mainly support, such as Riverbend funding résumé workshops and career counselling to help printers find new jobs.",
 checklist:["A <b>similarity</b>, signposted","At least one <b>difference</b> referring to both (<i>whereas</i>)","Links to <b>Riverbend</b> (redundant printers, factory closing)","Doesn't include sick leave as an entitlement"]}
]},

/* ===================== LESSON 20 ===================== */
{ id:"L20", unit:"U3 AOS2", title:"Participants in the workplace", mins:15, dp:"U3.2.8",
  terms:["describe the role"],
  steps:[
{t:"teach", h:"Five participants",
 body:`<p><b>Workplace relations</b> are the interactions between employers and employees, especially over wages and conditions. The study design names five participants.</p>
<table class="mc"><tr><th>Participant</th><th>Role</th></tr>
<tr><td><b>Human resource managers</b></td><td>Manage the business's relationship with its employees: recruitment, training, performance, termination; negotiate wages and conditions on the employer's behalf; ensure the business complies with workplace laws</td></tr>
<tr><td><b>Employees</b></td><td>Carry out their work; negotiate their pay and conditions, either directly or through a representative such as a union; raise concerns</td></tr>
<tr><td><b>Unions</b></td><td>Organisations that <b>represent employees</b>: negotiating agreements, advising members, and representing them in disputes and before the Fair Work Commission</td></tr>
<tr><td><b>Employer associations</b></td><td>Organisations that <b>represent employers</b>: advising members on workplace law, helping in negotiations, and representing them before the Fair Work Commission</td></tr>
<tr><td><b>Fair Work Commission (FWC)</b></td><td>Australia's <b>independent national workplace relations tribunal</b>: sets and reviews <b>awards</b> and the national minimum wage, <b>approves enterprise agreements</b>, and helps <b>resolve disputes</b>, including unfair dismissal claims</td></tr></table>`},
{t:"teach", h:"Mirror images",
 body:`<p class="contrast"><b>Minimal contrast:</b> unions and employer associations do the same kinds of things (advise, negotiate, represent) for opposite sides: unions for <b>employees</b>, employer associations for <b>employers</b>.</p>
<p>The <b>FWC</b> is different again. It doesn't represent either side; it is the <b>independent</b> umpire.</p>`},
{t:"mcq", id:"L20q1", q:"A group of small retailers joins an organisation that advises them on award rates and represents them at the FWC. This organisation is:",
 opts:["an employer association","a trade union","the Fair Work Commission","a human resource manager"],
 a:0, fb:"It represents employers, so it's an employer association."},
{t:"mcq", id:"L20q2", q:"Which is a role of the Fair Work Commission?",
 opts:["Approving enterprise agreements","Representing employees in negotiations","Recruiting staff for businesses","Advising employers on hiring"],
 a:0, fb:"The FWC is independent. Representing employees is a union role; recruiting is an HR role; advising employers is an employer association role."},
{t:"sort", id:"L20s1", q:"Which participant is this?",
 buckets:["HR manager","Employees","Union","Employer association","FWC"],
 items:[["Represents nurses in pay negotiations with a hospital",2],
        ["Sets the national minimum wage each year",4],
        ["Ensures a business follows workplace laws when hiring",0],
        ["Advises a group of builders on their legal obligations",3],
        ["Decides an unfair dismissal claim",4],
        ["Raise a concern about unsafe rosters with their manager",1]]},
{t:"mcq", id:"L20q3", q:"What does it mean to say the Fair Work Commission is <b>independent</b>?",
 opts:["It does not represent either employers or employees","It is owned and run by a group of large employers","It is run by unions to protect employees' interests","It only deals with disputes in government businesses"],
 a:0, fb:"The FWC is a tribunal that acts as an independent umpire, not a representative of either side."},
{t:"word", id:"L20w1", q:"An organisation that represents employees is a ______.", answers:["union","trade union","trade unions","unions"], fb:"A union."},
{t:"mcq", id:"L20q4", q:"Recall Lesson 3. Unions most directly represent the interests of which stakeholder group?",
 opts:["Employees","Customers","Suppliers","Owners"],
 a:0, fb:"Unions represent employees: fair pay, good conditions and job security."},
{t:"write", id:"L20x1", q:"“Describe the role of the Fair Work Commission in the workplace.” (3 marks)",
 model:"The Fair Work Commission is Australia's independent national workplace relations tribunal. It sets and reviews modern awards and the national minimum wage, which provide minimum pay and conditions for employees. It approves enterprise agreements negotiated between employers and employees. It also helps resolve workplace disputes, including through mediation and arbitration, and decides unfair dismissal claims.",
 checklist:["States that the FWC is <b>independent</b>","Gives at least <b>two specific</b> roles (awards/minimum wage, approving agreements, disputes)","Doesn't confuse it with a union or employer association"]}
]},

/* ===================== LESSON 21 ===================== */
{ id:"L21", unit:"U3 AOS2", title:"Awards and agreements", mins:15, dp:"U3.2.9",
  terms:["explain (advantage or disadvantage)"],
  steps:[
{t:"teach", h:"Two ways to set wages and conditions",
 body:`<p><b>Awards</b> (modern awards) set the <b>minimum</b> wages and conditions for employees in a particular <b>industry or occupation</b>, such as hospitality or retail. They are made and reviewed by the <b>Fair Work Commission</b>. Businesses don't negotiate them.</p>
<p><b>Enterprise agreements</b> set wages and conditions for a group of employees at <b>one workplace or business</b>. They are <b>negotiated</b> between the employer and employees, often through their union, then <b>approved by the Fair Work Commission</b>. Overall, employees must be <b>better off</b> than under the relevant award.</p>
<p class="non"><b>Common error flagged by the examiners:</b> agreements <b>are</b> legally binding.</p>`},
{t:"teach", h:"Side by side",
 body:`<table class="mc"><tr><th></th><th>Award</th><th>Enterprise agreement</th></tr>
<tr><td>Covers</td><td>An industry or occupation</td><td>One business or workplace</td></tr>
<tr><td>Made by</td><td>The FWC</td><td>Negotiated at the workplace; approved by the FWC</td></tr>
<tr><td>Sets</td><td>Minimum pay and conditions</td><td>Pay and conditions tailored to the business, overall better than the award</td></tr>
<tr><td>Legally binding?</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Advantage</td><td>Simple: no negotiation needed; a clear safety net</td><td>Can be tailored, e.g. linking pay rises to productivity</td></tr>
<tr><td>Disadvantage</td><td>Not tailored to a particular business</td><td>Negotiation is time-consuming and may lead to disputes</td></tr></table>`},
{t:"mcq", id:"L21q1", q:"Which statement about enterprise agreements is correct?",
 opts:["They are legally binding once approved by the FWC","They can't be negotiated with the help of a union","They are written by the FWC for a whole industry","They can leave employees worse off than the award"],
 a:0, fb:"Agreements are negotiated at the workplace, approved by the FWC and legally binding; employees must be better off overall than under the award."},
{t:"mcq", id:"L21q2", q:"A small café pays its staff the minimum rates in the hospitality award. Which is the main <b>advantage</b> of this for the café?",
 opts:["It avoids the time and cost of negotiating","It lets the café tailor conditions to its own needs","It allows the café to pay staff below the minimum","It means the café's staff can never raise a dispute"],
 a:0, fb:"Awards need no negotiation. They aren't tailored, can't be undercut, and don't prevent disputes."},
{t:"sort", id:"L21s1", q:"Award or enterprise agreement?",
 buckets:["Award","Enterprise agreement"],
 items:[["Made by the FWC for the whole retail industry",0],
        ["Negotiated between a hospital and its nurses' union",1],
        ["Can link pay rises to productivity at one workplace",1],
        ["Sets the minimum safety net for an occupation",0],
        ["Must leave employees better off overall than the award",1]]},
{t:"teach", h:"Explaining a disadvantage",
 body:`<p>In 2023, students were asked for one disadvantage of using agreements to set wages. High-scoring answers identified what enterprise agreements are and explained that, because they are <b>negotiated</b> between the employer and employees (or their unions), the process is <b>time-consuming</b> and may lead to <b>disputes</b>.</p>
<p>Common errors: saying agreements aren't legally binding, and talking vaguely about “agreements” without specifying the type.</p>`},
{t:"mcq", id:"L21q3", q:"Which is the best explanation of a disadvantage of enterprise agreements?",
 opts:["Because they're negotiated between the employer and staff or unions, agreement takes time and may cause disputes.",
       "Enterprise agreements are not legally binding, so the employer can change the agreed pay rates whenever it wants to.",
       "Agreements are bad because the employees and the employer might not agree with each other about everything in them.",
       "Enterprise agreements are set by the Fair Work Commission, so the business has no say over what is included in them."],
 a:0, fb:"Only the first is accurate and explains why. Agreements are binding; they're negotiated by the parties, not set by the FWC; the third is vague."},
{t:"word", id:"L21w1", q:"Minimum wages and conditions for a whole industry are set out in an ______.", answers:["award","modern award","awards"], fb:"An award (modern award)."},
{t:"mcq", id:"L21q4", q:"Recall Lesson 20. Who approves enterprise agreements?",
 opts:["The Fair Work Commission","The employer association","The HR manager","The union"],
 a:0, fb:"The FWC approves agreements negotiated at the workplace."},
{t:"write", id:"L21x1", q:"Case: <i>Metro Movers, a removalist company, is considering moving from the award to an enterprise agreement.</i> “Explain one advantage and one disadvantage for Metro Movers of using an enterprise agreement.” (4 marks)",
 model:"An enterprise agreement is negotiated between Metro Movers and its employees, or their union, and approved by the Fair Work Commission. An advantage is that it can be tailored to the business: for example, Metro Movers could agree to flexible weekend hours, when most people move house, in exchange for higher pay, which could also improve productivity. A disadvantage is that negotiating the agreement could take Metro Movers a long time and could lead to disputes with staff, taking managers' time away from running the business.",
 checklist:["Shows what an <b>enterprise agreement</b> is","One <b>advantage</b>, explained and linked to Metro Movers","One <b>disadvantage</b>, explained and linked","Doesn't say agreements aren't binding"]}
]},

/* ===================== LESSON 22 ===================== */
{ id:"L22", unit:"U3 AOS2", title:"Resolving disputes: mediation and arbitration", mins:15, dp:"U3.2.10",
  terms:["describe (a process)"],
  steps:[
{t:"teach", h:"What a workplace dispute is",
 body:`<p>A <b>workplace dispute</b> is a disagreement between an employer and one or more employees, for example over pay, rosters, conditions, safety or a dismissal.</p>
<p>Disputes are usually resolved step by step, starting inside the business and only moving outside if needed:</p>${DIAGRAM_DISPUTE}`},
{t:"teach", h:"Grievance procedures",
 body:`<p>A <b>grievance procedure</b> is a set of steps, usually set out in a business's policy or enterprise agreement, for raising and resolving a complaint <b>inside the business</b>. Typically the employee raises it with their supervisor, and if it isn't resolved, it moves up to higher management or HR.</p>
<p>Resolving disputes internally is usually quicker, cheaper and less damaging to working relationships than going outside.</p>`},
{t:"teach", h:"Mediation vs arbitration",
 body:`<p><b>Mediation:</b> a <b>neutral third party</b> (the mediator) helps the disputing parties talk through the issues and <b>reach their own agreement</b>. The mediator does <b>not</b> make a decision.</p>
<p><b>Arbitration:</b> an <b>independent third party</b> (the arbitrator), such as the Fair Work Commission, <b>hears both sides</b> and <b>makes a decision</b> that is <b>legally binding</b>. It is more formal and is often used when other methods have failed.</p>
<p class="non"><b>Common error flagged by the examiners in 2025:</b> stating that mediation always leads to a binding outcome. That is true of arbitration; mediation leads to a binding outcome only in certain circumstances.</p>
<p class="contrast"><b>The one question that sorts them:</b> who makes the decision? Mediation: the parties. Arbitration: the third party.</p>`},
{t:"mcq", id:"L22q1", q:"A neutral person meets with a manager and an employee, helps them understand each other's concerns, and the two sides agree on a new roster. This is:",
 opts:["Mediation","Arbitration","A grievance procedure","An appraisal"],
 a:0, fb:"The third party helped, but the parties made the agreement themselves."},
{t:"mcq", id:"L22q2", q:"After negotiations fail, the FWC hears both sides of a pay dispute and issues a decision both must follow. This is:",
 opts:["Arbitration","Mediation","A grievance procedure","An enterprise agreement"],
 a:0, fb:"An independent third party decides, and the decision is binding."},
{t:"mcq", id:"L22q3", q:"Which statement is correct?",
 opts:["Mediation is not usually binding; arbitration is","Both mediation and arbitration are always binding","Mediation is binding; arbitration is not binding","Neither mediation nor arbitration is ever binding"],
 a:0, fb:"Arbitration produces a binding decision; mediation helps the parties reach their own agreement and is binding only in certain circumstances."},
{t:"sort", id:"L22s1", q:"Which dispute resolution process?",
 buckets:["Grievance procedure","Mediation","Arbitration"],
 items:[["An employee raises a complaint with her supervisor, then HR",0],
        ["A third party makes a legally binding decision",2],
        ["A neutral third party helps both sides find their own solution",1],
        ["The most formal of the three, often a last resort",2],
        ["Steps set out in the business's own policy",0]]},
{t:"word", id:"L22w1", q:"A process where an independent third party makes a binding decision: ______", answers:["arbitration"], fb:"Arbitration."},
{t:"mcq", id:"L22q4", q:"Recall Lesson 20. Which participant can act as the arbitrator in a workplace dispute?",
 opts:["The Fair Work Commission","The employees' union","The employer association","The HR manager"],
 a:0, fb:"The arbitrator must be independent. Unions and employer associations represent one side; the HR manager works for the employer."},
{t:"write", id:"L22x1", q:"Case: <i>Staff at Bayside Bakery are in a dispute with the owner over new early-morning rosters.</i> “Describe how mediation could be used to resolve the dispute at Bayside Bakery.” (3 marks)",
 model:"Mediation involves a neutral third party, the mediator, helping the disputing parties reach their own agreement. The mediator would meet with Bayside Bakery's owner and the staff, help each side explain their concerns (for example, the owner's need for early baking and the staff's difficulty with early starts), and encourage them to explore options such as rotating early shifts. The mediator would not make a decision; the owner and staff would reach their own agreement, which is usually not legally binding.",
 checklist:["Shows what <b>mediation</b> is (neutral third party helps)","States that the <b>parties decide</b>, not the mediator","Doesn't claim mediation is always binding","Links to <b>Bayside Bakery</b> (owner, staff, rosters)"]}
]},

/* ===================== LESSON 23 ===================== */
{ id:"L23", unit:"U3 AOS3", title:"Operations systems and objectives", mins:15, dp:"U3.3.1–2",
  terms:["explain (the relationship)"],
  steps:[
{t:"teach", h:"What operations management is",
 body:`<p><b>Operations management</b> is managing the process of turning <b>inputs</b> into <b>outputs</b>: the goods or services a business sells.</p>
<p>Every business has an <b>operations system</b> with three elements:</p>${DIAGRAM_IPO}`},
{t:"teach", h:"The three elements",
 body:`<p><b>Inputs:</b> the resources used in production: raw materials, labour (staff and their skills), capital (equipment, machinery, buildings, technology), energy, information.</p>
<p><b>Processes:</b> the <b>actions</b> that transform the inputs: mixing, assembling, cooking, cutting, checking, serving, cleaning. A useful test: a process can usually be described with a verb.</p>
<p><b>Outputs:</b> the finished good or service that goes to the customer.</p>
<p class="contrast"><b>Minimal contrast:</b> an oven is an <b>input</b> (a capital resource); <b>baking</b> is the <b>process</b> the oven is used for.</p>`},
{t:"mcq", id:"L23q1", q:"At a car factory, which of these is a <b>process</b>?",
 opts:["Welding the panels together","The robotic welding arms","The steel sheets delivered","The finished cars on the lot"],
 a:0, fb:"Welding is an action that transforms inputs. The robots and steel are inputs; finished cars are outputs."},
{t:"sort", id:"L23s1", q:"Input, process or output? (a bakery)",
 buckets:["Input","Process","Output"],
 items:[["Flour",0],["Kneading the dough",1],["A loaf of sourdough",2],["The bakers' skills",0],["The industrial oven",0],["Packaging the loaves",1]]},
{t:"teach", h:"Operations and objectives",
 body:`<p>Operations is where most of a business's resources are used, so how it is managed has a direct effect on objectives:</p>
<ul><li>Using fewer inputs for the same output, with less waste, improves <b>efficiency</b>, cuts costs and lifts <b>profit</b>.</li>
<li>Producing the right goods, of the right quality, on time, helps <b>fulfil a market need</b>, raise sales and <b>market share</b>, and so improves <b>effectiveness</b>.</li></ul>
<p>Remember Lesson 2: efficiency is about <b>resources</b>; effectiveness is about <b>achieving objectives</b>. The 2024 and 2025 examiners both reported that students run the two together. Write about them separately.</p>`},
{t:"mcq", id:"L23q2", q:"A bakery reorganises its processes so the same number of loaves is made with 15% less labour time. This most directly improves:",
 opts:["efficiency","effectiveness","market share","social need"],
 a:0, fb:"The same output from fewer inputs is efficiency."},
{t:"mcq", id:"L23q3", q:"Which response best explains how operations management can help a business make a profit?",
 opts:["Cutting wasted materials lowers costs, so expenses fall and profit rises.",
       "Operations management is the process of turning inputs into outputs for sale.",
       "Operations management helps a business achieve every one of its objectives.",
       "Good operations management is important for profit in every kind of business."],
 a:0, fb:"Only the first names a specific operations action and links it to profit. The others define, generalise or assert without explaining."},
{t:"word", id:"L23w1", q:"The finished good or service that leaves the operations system is the ______.", answers:["output","outputs"], fb:"Output."},
{t:"mcq", id:"L23q4", q:"Recall Lesson 9. Training staff to use new equipment is a strategy from HR. In the operations system, the staff's skills are:",
 opts:["an input","a process","an output","an objective"],
 a:0, fb:"Labour and its skills are a resource that goes into production: an input."},
{t:"write", id:"L23x1", q:"Case: <i>Fresh Juice Co. blends fruit into bottled juice.</i> “Identify one input, one process and one output at Fresh Juice Co.” (3 marks)",
 model:"Input: fresh fruit (or staff, or the blending machines). Process: blending the fruit (or bottling the juice). Output: bottled juice sold to customers.",
 checklist:["Input is a <b>resource</b> (a thing or person that goes in)","Process is an <b>action</b> (a verb)","Output is the <b>finished product</b>","All three relate to Fresh Juice Co."]}
]},

/* ===================== LESSON 24 ===================== */
{ id:"L24", unit:"U3 AOS3", title:"Manufacturing vs service businesses", mins:15, dp:"U3.3.3",
  terms:["distinguish"],
  steps:[
{t:"teach", h:"Two kinds of operations",
 body:`<p>A <b>manufacturing business</b> produces <b>tangible</b> goods: physical things you can touch, store and transport (cars, bread, furniture).</p>
<p>A <b>service business</b> provides <b>intangible</b> services: an activity done for the customer (a haircut, a flight, accounting advice, hiring out formal wear).</p>`},
{t:"teach", h:"How their operations differ",
 body:`<table class="mc"><tr><th></th><th>Manufacturing</th><th>Service</th></tr>
<tr><td>Output</td><td>Tangible good</td><td>Intangible service</td></tr>
<tr><td>Storage</td><td>Can be stored as stock</td><td>Can't be stored: an empty seat on today's flight is lost</td></tr>
<tr><td>Customer</td><td>Usually not present during production</td><td>Often present; produced and used at the same time</td></tr>
<tr><td>Standardisation</td><td>Easier to standardise and automate</td><td>Harder; varies with the staff member and the customer</td></tr>
<tr><td>Measuring quality</td><td>Measure the product against specifications</td><td>Depends more on customer perception</td></tr>
<tr><td>Main input</td><td>Often capital-intensive (machinery)</td><td>Often labour-intensive (staff)</td></tr></table>
<p class="non"><b>Examiner warning (2024):</b> some students treated a business that <i>hires out</i> formal wear as a manufacturer, and so gave strategies that didn't fit. Check what the business actually does.</p>`},
{t:"mcq", id:"L24q1", q:"Which of these is a <b>service</b> business?",
 opts:["A business that hires out party equipment","A factory that makes plastic party plates","A bakery that bakes and sells birthday cakes","A workshop that builds custom dining tables"],
 a:0, fb:"Hiring out equipment is an activity done for the customer. It doesn't make the goods."},
{t:"mcq", id:"L24q2", q:"Why can't a cinema store its unsold seats for next week?",
 opts:["A service is used as it's produced, so can't be stored","Cinemas don't have enough space to hold extra seats","The law prevents cinemas from selling the same seat twice","Customers prefer to buy their tickets well in advance"],
 a:0, fb:"Services are intangible and produced and consumed at the same time. Tonight's empty seat is gone."},
{t:"sort", id:"L24s1", q:"Manufacturing or service?",
 buckets:["Manufacturing","Service"],
 items:[["A swimwear maker",0],["A rock-climbing centre",1],["A mini-golf course",1],["A stadium-seat manufacturer",0],["A frozen-meals producer",0],["A Pilates studio",1]]},
{t:"teach", h:"Distinguishing them",
 body:`<p>As in Lesson 8: every difference refers to <b>both</b>.</p>
<p class="non">“A manufacturer can store its products.” (only one side)</p>
<p class="goodex">“A manufacturer's goods are tangible and can be stored as stock, whereas a service is intangible and is used as it is produced, so it can't be stored.”</p>`},
{t:"mcq", id:"L24q3", q:"Which is a genuine difference between manufacturing and service operations?",
 opts:["Manufacturing quality is measured against specifications, whereas service quality depends more on customer perception",
       "Manufacturing businesses can use technology such as robots and automated lines to make products more efficiently",
       "Both manufacturing and service businesses turn inputs into outputs through a set of processes in an operations system",
       "Service businesses have customers who are often present while the service is being produced and used at the same time"],
 a:0, fb:"Only the first refers to both. One describes only manufacturing, one is a similarity, and one describes only services."},
{t:"word", id:"L24w1", q:"A service can't be touched. It is ______.", answers:["intangible"], fb:"Intangible."},
{t:"mcq", id:"L24q4", q:"Recall Lesson 23. At a hairdresser, the hairdresser's scissors are:",
 opts:["an input","a process","an output","a service"],
 a:0, fb:"Equipment is a capital input. Cutting the hair is the process; the haircut is the output."},
{t:"write", id:"L24x1", q:"“Distinguish between operations management in a manufacturing business and in a service business.” (3 marks)",
 model:"A manufacturing business produces tangible goods that can be stored as stock, whereas a service business produces intangible services that are used as they are produced and can't be stored. In manufacturing the customer is usually not present during production, whereas in a service the customer is often present. Manufacturing is also easier to standardise and automate, whereas services vary more with the staff member and the customer.",
 checklist:["Each difference refers to <b>both</b> types (<i>whereas</i>)","Uses correct terms (tangible/intangible)","At least two differences for 3 marks"]}
]},

/* ===================== LESSON 25 ===================== */
{ id:"L25", unit:"U3 AOS3", title:"Technology strategies", mins:15, dp:"U3.3.4",
  terms:["explain (efficiency and effectiveness separately)"],
  steps:[
{t:"teach", h:"Six technology strategies",
 body:`<table class="mc"><tr><th>Strategy</th><th>What it is</th></tr>
<tr><td><b>Automated production line</b></td><td>A production line where materials move through the stages and are processed with little or no human involvement</td></tr>
<tr><td><b>Robotics</b></td><td>Programmable machines that carry out tasks, often repetitive, precise or dangerous ones</td></tr>
<tr><td><b>Computer-aided design (CAD)</b></td><td>Software used to design and test products on screen before they are made</td></tr>
<tr><td><b>Computer-aided manufacturing (CAM)</b></td><td>Computers controlling the machines that make the product, often from a CAD design</td></tr>
<tr><td><b>Artificial intelligence (AI)</b></td><td>Computer systems that perform tasks that normally need human judgement: forecasting demand, spotting defects, answering customer queries</td></tr>
<tr><td><b>Online services</b></td><td>Delivering or selling services online: booking, ordering, payment, customer support</td></tr></table>`},
{t:"mcq", id:"L25q1", q:"A surfboard maker designs and tests new board shapes on screen before making any. Which strategy is this?",
 opts:["Computer-aided design","Computer-aided manufacturing","Automated production line","Online services"],
 a:0, fb:"Designing and testing on screen is CAD. CAM would be computers controlling the machines that cut the boards."},
{t:"mcq", id:"L25q2", q:"What is the key difference between CAD and CAM?",
 opts:["CAD designs the product; CAM is computers controlling its making","CAD is used only by service firms; CAM only by manufacturers","CAD replaces all of the staff; CAM replaces only some of them","CAD is a type of robotics; CAM is a kind of online service"],
 a:0, fb:"CAD designs; CAM makes. They are often used together."},
{t:"teach", h:"Efficiency and effectiveness: separately",
 body:`<p>Exam questions often ask how a strategy improves <b>efficiency</b>, <b>effectiveness</b>, or both. In 2025, many students treated “efficiency and effectiveness” as one generic term. Explain them separately.</p>
<p><b>Example: automated production line at a bread factory</b></p>
<p class="goodex"><b>Efficiency:</b> the line moves dough through mixing, baking and slicing with little manual handling, so less labour time is used per loaf, lowering costs.</p>
<p class="goodex"><b>Effectiveness:</b> the line produces consistent loaves with fewer defects, so more bread meets customer expectations, raising sales and helping meet the objective of increasing market share.</p>
<p class="non"><b>Examiner warning (2024):</b> explaining how a strategy meets a business's stated objective shows <i>effectiveness</i>, not efficiency. If the question says efficiency, talk about resources.</p>`},
{t:"mcq", id:"L25q3", q:"Which sentence explains how robotics improves <b>efficiency</b>?",
 opts:["Robots work around the clock at a steady pace, so more is made for the same labour cost.",
       "Robots help the business meet its objective of raising customer satisfaction by 10% next year.",
       "Robots are programmable machines that carry out repetitive and dangerous tasks in factories.",
       "Robots improve both efficiency and effectiveness for many businesses in many industries."],
 a:0, fb:"Efficiency is about using resources well: more output for the same inputs. Meeting an objective is effectiveness; the others define or generalise."},
{t:"sort", id:"L25s1", q:"Is each statement about efficiency or effectiveness?",
 buckets:["Efficiency","Effectiveness"],
 items:[["AI forecasts demand, so less unsold food is thrown out",0],
        ["Online booking means customers can book at any time, lifting sales towards the target",1],
        ["CAD catches design faults before materials are wasted",0],
        ["Robots make fewer errors, so more products meet customer expectations",1]]},
{t:"mcq", id:"L25q4", q:"Which technology strategy best suits a <b>service</b> business such as a physiotherapy clinic?",
 opts:["Online services for booking and payment","An automated production line for treatments","Computer-aided manufacturing of treatments","Robotics to replace all of the physiotherapists"],
 a:0, fb:"Online services fit services. The others are manufacturing strategies that don't fit what a clinic does."},
{t:"word", id:"L25w1", q:"Software used to design products on screen: computer-aided ______.", answers:["design"], fb:"Computer-aided design (CAD)."},
{t:"mcq", id:"L25q5", q:"Recall Lesson 24. Why is automation generally easier in manufacturing than in services?",
 opts:["Manufactured goods are simpler to standardise","Services never use any form of technology","Manufacturers don't employ any staff at all now","Services are always more expensive to run"],
 a:0, fb:"Standardised, repeated tasks suit automation; services vary more with the staff member and customer."},
{t:"write", id:"L25x1", q:"Case: <i>Snug Socks makes socks by hand on small machines.</i> “Explain how an automated production line could improve <b>both</b> the efficiency and the effectiveness of Snug Socks' processes.” (4 marks)",
 model:"An automated production line moves materials through each stage of production with little human involvement. It could improve the efficiency of Snug Socks' processes because knitting, toe-closing and packing would happen continuously with less manual handling, so less labour time is used for each pair, lowering costs. It could improve effectiveness because the machines produce consistent socks with fewer defects, so more pairs meet customers' expectations, helping Snug Socks increase its sales and market share.",
 checklist:["Shows what an <b>automated production line</b> is","<b>Efficiency</b> explained separately (resources, time, cost)","<b>Effectiveness</b> explained separately (objectives, quality, sales)","Linked to Snug Socks' <b>processes</b>"]}
]},

/* ===================== LESSON 26 ===================== */
{ id:"L26", unit:"U3 AOS3", title:"Materials strategies", mins:15, dp:"U3.3.5",
  terms:["describe (linked to inputs)"],
  steps:[
{t:"teach", h:"Managing materials",
 body:`<p>Materials are a major <b>input</b>. Too few, and production stops; too many, and money is tied up in stock that may spoil, be stolen or go out of date. The study design names four strategies.</p>
<table class="mc"><tr><th>Strategy</th><th>What it does</th></tr>
<tr><td><b>Forecasting</b></td><td>Predicts future demand (often from past sales and trends), so the business knows how much it will need to make and what inputs it will need</td></tr>
<tr><td><b>Master production schedule (MPS)</b></td><td>A plan of <b>what</b> will be produced, <b>how much</b>, and <b>when</b>, based on the forecast and orders</td></tr>
<tr><td><b>Materials requirement planning (MRP)</b></td><td>Works back from the MPS to calculate exactly which materials are needed, in what quantities, and when they must be ordered</td></tr>
<tr><td><b>Just in Time (JIT)</b></td><td>Materials arrive <b>just as they are needed</b> for production, so little stock is held</td></tr></table>`},
{t:"teach", h:"How they connect",
 body:`<p>The first three form a chain: <b>forecast</b> demand → set the <b>MPS</b> (what to make and when) → <b>MRP</b> calculates the materials to order. JIT is about <b>timing the arrival</b> of those materials.</p>
<p class="non"><b>Examiner warning (2023):</b> many students who described forecasting linked it to <b>outputs</b>. In a materials question, link forecasting to <b>inputs</b>: knowing demand tells the business how much flour to order.</p>`},
{t:"mcq", id:"L26q1", q:"A bakery's ingredients are delivered each morning just before baking starts, so almost no stock is kept. This is:",
 opts:["Just in Time","Forecasting","Master production schedule","Materials requirement planning"],
 a:0, fb:"Materials arriving just as needed, with little stock held, is JIT."},
{t:"mcq", id:"L26q2", q:"Which correctly describes materials requirement planning?",
 opts:["It calculates which materials are needed, how many, and when to order","It predicts customer demand using past sales data and current trends","It sets out which products will be made, in what quantity, and when","It arranges for all materials to arrive just as production begins"],
 a:0, fb:"The others describe forecasting, the MPS and JIT."},
{t:"sort", id:"L26s1", q:"Which materials strategy?",
 buckets:["Forecasting","MPS","MRP","JIT"],
 items:[["Using last winter's sales to predict this winter's demand",0],
        ["A plan to make 400 jackets in week 3 and 600 in week 4",1],
        ["Working out the fabric and zips needed for those jackets",2],
        ["Zips delivered the day the jackets are sewn",3]]},
{t:"teach", h:"Linking to efficiency of inputs",
 body:`<p>A strong answer about a materials strategy: describe the strategy → link it to the <b>inputs</b> in the case → explain the <b>efficiency</b> (or effectiveness) gain.</p>
<p class="goodex">“Using JIT, flour, oil and sugar arrive only as they are needed, so less stock is held and less spoils. Fewer wasted inputs and lower storage costs make better use of resources, improving the efficiency of the bakery's inputs.”</p>
<p>A risk of JIT to know for <i>discuss</i> questions: if a supplier is late, production stops, because there is no buffer stock.</p>`},
{t:"mcq", id:"L26q3", q:"Which is the main risk of Just in Time?",
 opts:["A late delivery can halt production, with no buffer stock","Large stocks of materials may spoil before they are ever used","Money is tied up in a big warehouse of unused raw materials","It relies on forecasting, which is never used by manufacturers"],
 a:0, fb:"The second and third options describe the problems JIT is meant to <i>solve</i>."},
{t:"word", id:"L26w1", q:"Materials arriving exactly when needed: Just in ______.", answers:["time"], fb:"Just in Time (JIT)."},
{t:"mcq", id:"L26q4", q:"Recall Lesson 23. Materials strategies most directly manage which element of the operations system?",
 opts:["Inputs","Processes","Outputs","Objectives"],
 a:0, fb:"Materials are inputs."},
{t:"write", id:"L26x1", q:"Case: <i>Pasta Bella makes fresh pasta, but often throws out eggs that go off in storage.</i> “Describe how Just in Time could improve the efficiency of Pasta Bella's inputs.” (3 marks)",
 model:"Just in Time is a materials strategy where inputs arrive just as they are needed for production, so little stock is held. Pasta Bella could arrange for eggs and flour to be delivered daily, just before each production run. Because eggs would no longer sit in storage, fewer would go off and be thrown out, so less of Pasta Bella's inputs and money would be wasted, improving the efficiency of its inputs.",
 checklist:["Describes <b>JIT</b>","Links to Pasta Bella's <b>inputs</b> (eggs, flour)","Explains the <b>efficiency</b> gain (less waste/cost)"]}
]},

/* ===================== LESSON 27 ===================== */
{ id:"L27", unit:"U3 AOS3", title:"Quality strategies", mins:15, dp:"U3.3.6",
  terms:["propose and justify"],
  steps:[
{t:"teach", h:"What quality means",
 body:`<p>In operations, <b>quality</b> means goods or services that meet a high standard: they <b>meet or exceed customer expectations</b>, are <b>fit for purpose</b>, meet the business's production standards, and have few or no defects.</p>
<p>The 2024 examiners accepted any two of these aspects for a 2-mark definition, but not using “quality” as a word without explaining what it means.</p>`},
{t:"teach", h:"Three strategies", body:`${DIAGRAM_QUALITY}`},
{t:"teach", h:"Telling them apart",
 body:`<p><b>Quality control (QC):</b> <b>inspecting outputs</b> (or samples of them) against set standards and removing those that fall short. It <b>detects</b> defects after production.</p>
<p><b>Quality assurance (QA):</b> the business commits to meeting set <b>standards throughout production</b>, often certified by an independent body (such as ISO 9001), so customers are assured of consistent quality.</p>
<p><b>Total Quality Management (TQM):</b> a <b>whole-business</b> approach where <b>every employee</b> is responsible for quality at every stage, with a focus on the customer, <b>continuous improvement</b> and <b>preventing</b> defects.</p>
<p class="contrast"><b>Minimal contrast:</b> a team that checks finished products is quality control. Every staff member improving quality at every stage is TQM.</p>`},
{t:"mcq", id:"L27q1", q:"At the end of the line, staff pull every tenth bottle of sauce and test its taste and thickness, rejecting batches that fail. This is:",
 opts:["Quality control","Quality assurance","Total Quality Management","Zero defects"],
 a:0, fb:"Inspecting outputs against standards and rejecting failures is quality control."},
{t:"mcq", id:"L27q2", q:"A furniture maker trains every employee to spot and fix problems at each stage, holds weekly improvement meetings, and surveys customers constantly. This is:",
 opts:["Total Quality Management","Quality control","Quality assurance","Master production schedule"],
 a:0, fb:"Every employee responsible, at every stage, with continuous improvement and customer focus: TQM."},
{t:"sort", id:"L27s1", q:"QC, QA or TQM?",
 buckets:["Quality control","Quality assurance","TQM"],
 items:[["Gaining ISO 9001 certification for production",1],
        ["Inspectors checking finished garments",0],
        ["Every worker can stop the line to fix a fault",2],
        ["A culture of continuous improvement across the business",2],
        ["Removing faulty units before they are shipped",0]]},
{t:"teach", h:"Linking to outputs and effectiveness",
 body:`<p>In 2023, students had to propose a quality strategy to improve the <b>effective</b> management of <b>outputs</b> at a bread maker. Examiners reported two common errors:</p>
<ul><li>linking the strategy to the wrong element (processes rather than <b>outputs</b>)</li>
<li>linking to <b>efficiency</b> when the question asked about <b>effectiveness</b></li></ul>
<p class="goodex">“Quality control: trained staff inspect loaves and remove substandard bread before it reaches supermarkets. More customers receive fresh, crisp bread, so satisfaction and repeat sales rise, helping the business achieve its objective of increasing profit: improving effectiveness.”</p>`},
{t:"mcq", id:"L27q3", q:"Which sentence links quality control to <b>effectiveness</b>?",
 opts:["Removing faulty chairs means customers get chairs that meet expectations, lifting sales.",
       "Removing faulty chairs means fewer raw materials are used for each chair that is sold.",
       "Quality control means inspecting chairs at the end of the line against set standards.",
       "Quality control is one of three quality strategies, along with both QA and TQM."],
 a:0, fb:"Effectiveness is about objectives: satisfied customers and more sales. The second is about resources (efficiency); the others define or classify."},
{t:"word", id:"L27q4w", q:"Total ______ Management", answers:["quality"], fb:"Total Quality Management (TQM)."},
{t:"mcq", id:"L27q5", q:"Recall Lesson 15. In a <i>propose and justify</i> answer, what does <i>justify</i> require?",
 opts:["Reasons and benefits, using case evidence","Strengths and weaknesses, then a judgement","A step-by-step description of the process","A definition of the strategy and nothing else"],
 a:0, fb:"Justify means give reasons why it's a good choice, not strengths and weaknesses."},
{t:"write", id:"L27x1", q:"Case: <i>Bloom Candles has had many complaints about candles that crack or burn unevenly.</i> “Propose and justify one quality strategy to improve the effectiveness of Bloom Candles' outputs.” (4 marks)",
 model:"Bloom Candles should use quality control: trained staff would inspect a sample from each batch of finished candles, test-burning them and checking for cracks, and remove any batch that fails before it is sent to stores. This is justified because the complaints show faulty candles are reaching customers. Removing faulty outputs means customers receive candles that burn as expected, so complaints fall and customers buy again, helping Bloom Candles meet its sales objectives and so improving effectiveness.",
 checklist:["<b>Proposes</b> a specific strategy and what it would involve","Links to <b>outputs</b> (the finished candles)","Links to <b>effectiveness</b> (objectives, customers), not efficiency","Justified with case evidence (the complaints)"]}
]},

/* ===================== LESSON 28 ===================== */
{ id:"L28", unit:"U3 AOS3", title:"Waste minimisation", mins:15, dp:"U3.3.7",
  terms:["explain how"],
  steps:[
{t:"teach", h:"Reduce, reuse, recycle",
 body:`<p><b>Waste</b> is any resource used that doesn't add value to the final product: excess materials, packaging, energy, time, defective outputs.</p>
<p><b>Reduce:</b> use <b>fewer</b> resources in the first place. Example: cut excess packaging around frozen meals.</p>
<p><b>Reuse:</b> use a material <b>again</b> for the same or another purpose, without reprocessing it. Example: customers return containers, which are cleaned and refilled.</p>
<p><b>Recycle:</b> <b>reprocess</b> waste materials into new products or materials. Example: offcuts of vegetables made into a new soup range; scrap metal melted down.</p>
<p class="contrast"><b>Minimal contrast:</b> reuse keeps the item in its existing form; recycle turns it into something new.</p>`},
{t:"mcq", id:"L28q1", q:"A brewery collects its empty glass bottles from pubs, washes them and refills them. This is:",
 opts:["Reuse","Recycle","Reduce","Pull"],
 a:0, fb:"The bottles are used again in the same form. Melting them into new glass would be recycling."},
{t:"mcq", id:"L28q2", q:"A furniture maker redesigns a chair so it needs 20% less timber. This is:",
 opts:["Reduce","Reuse","Recycle","Takt"],
 a:0, fb:"Using fewer resources in the first place is reduce."},
{t:"sort", id:"L28s1", q:"Reduce, reuse or recycle?",
 buckets:["Reduce","Reuse","Recycle"],
 items:[["Shredding used cardboard into packing material",2],["Cutting the number of printed invoices by going online",0],["Using delivery pallets again for the next shipment",1],["Turning fabric offcuts into new cushion stuffing",2],["Switching to thinner, lighter packaging",0]]},
{t:"teach", h:"Explaining how it helps",
 body:`<p>Good answers say <b>what</b> the business would do and <b>how</b> it reduces waste, then link to efficiency or effectiveness.</p>
<p class="goodex">“By reusing pallets for each shipment, the business no longer buys new ones, so fewer resources are used for the same output, lowering costs and improving efficiency.”</p>
<p>Waste minimisation also supports <b>corporate social responsibility</b> (Lesson 30), because less waste goes to landfill.</p>`},
{t:"mcq", id:"L28q3", q:"Which sentence explains how recycling improves efficiency?",
 opts:["Turning offcuts into a new product earns revenue from discarded materials, so more output comes from the same inputs.",
       "Recycling is the process of turning waste materials into new materials or products, rather than sending them to landfill.",
       "Recycling is good for the environment, and many customers now expect the businesses they buy from to recycle their waste.",
       "Recycling is one of the three waste minimisation strategies in the study design, alongside reducing and reusing."],
 a:0, fb:"Only the first shows how recycling improves the use of resources. The others define, give a CSR point, or classify."},
{t:"word", id:"L28w1", q:"Using fewer resources in the first place: ______", answers:["reduce","reducing"], fb:"Reduce."},
{t:"mcq", id:"L28q4", q:"Recall Lesson 2. Cutting waste so the same output uses fewer materials most directly improves:",
 opts:["efficiency","effectiveness","market share","social need"],
 a:0, fb:"Fewer inputs for the same output: efficiency."},
{t:"write", id:"L28x1", q:"Case: <i>Crumb and Co., a café, throws out unsold pastries and many takeaway cups each day.</i> “Explain how Crumb and Co. could use <b>two</b> waste minimisation strategies.” (4 marks)",
 model:"Crumb and Co. could reduce waste by baking fewer pastries each afternoon, based on sales records, so fewer unsold pastries are thrown out and less flour, butter and labour is wasted. It could also reuse by offering a discount to customers who bring their own cup, or by introducing a returnable cup scheme, so fewer disposable cups are bought and thrown away. Both strategies mean fewer resources are used for the same sales, lowering costs and improving efficiency.",
 checklist:["Two <b>different</b> strategies, correctly named","Says <b>what Crumb and Co. would do</b> for each","Explains <b>how</b> each cuts waste"]}
]},

/* ===================== LESSON 29 ===================== */
{ id:"L29", unit:"U3 AOS3", title:"Lean management", mins:15, dp:"U3.3.8",
  terms:["explain (no circular definitions)"],
  steps:[
{t:"teach", h:"What lean management is",
 body:`<p><b>Lean management</b> aims to systematically remove anything in production that doesn't add value for the customer: overproduction, waiting, excess stock, unnecessary movement, defects.</p>
<p>The study design names four lean strategies: <b>pull</b>, <b>one-piece flow</b>, <b>takt</b> and <b>zero defects</b>.</p>`},
{t:"teach", h:"Pull", body:`<p><b>Pull:</b> production is triggered by <b>actual customer demand</b>. Nothing is made until a customer wants it, so the business doesn't overproduce and stockpile.</p>${DIAGRAM_PULL}
<p class="non"><b>Examiner warning (2023):</b> students confused pull with <b>Just in Time</b>. JIT is a <b>materials</b> strategy about when inputs arrive; pull is a <b>lean</b> strategy about what triggers production.</p>`},
{t:"teach", h:"One-piece flow, takt, zero defects",
 body:`<p><b>One-piece flow:</b> products move through production <b>one unit at a time</b>, each step completed before passing the unit to the next, instead of in large batches. Defects are found straight away, and there is less work waiting between stations.</p>
<p><b>Takt:</b> the <b>pace</b> of production set to match the rate of customer demand. Example: if customers buy 480 chairs in an 8-hour day, one chair must be finished every minute.</p>
<p><b>Zero defects:</b> aiming for <b>no faulty products at all</b>, by building quality into every step so nothing has to be scrapped or reworked.</p>
<p class="non"><b>Don't define a term with itself.</b> The examiners gave the example: “zero defects reduces waste because it has zero defects” shows no understanding. Say what it actually involves.</p>`},
{t:"mcq", id:"L29q1", q:"A custom bike maker only starts building a bike when a customer places an order. Which lean strategy is this?",
 opts:["Pull","Takt","One-piece flow","Just in Time"],
 a:0, fb:"Customer demand triggers production: pull. JIT would be about when the frames and parts arrive."},
{t:"mcq", id:"L29q2", q:"A factory works out that customers buy 240 kettles in an 8-hour shift, so it sets the line to finish one kettle every 2 minutes. This is:",
 opts:["Takt","Pull","Zero defects","One-piece flow"],
 a:0, fb:"Setting the pace of production to match demand is takt."},
{t:"mcq", id:"L29q3", q:"Which is the clearest difference between pull and Just in Time?",
 opts:["Pull is what triggers production; JIT is when materials arrive","Pull is used only by service businesses; JIT only by manufacturers","Pull means holding large stocks; JIT means holding no stock at all","Pull is a quality strategy, whereas JIT is a technology strategy"],
 a:0, fb:"Pull: customer demand triggers production (lean). JIT: inputs arrive as needed (materials)."},
{t:"sort", id:"L29s1", q:"Which lean strategy?",
 buckets:["Pull","One-piece flow","Takt","Zero defects"],
 items:[["Each sandwich is fully made before the next is started",1],
        ["Every step is designed so that no faulty items are produced",3],
        ["Meals are cooked only once a customer orders them",0],
        ["A seat must be finished every 90 seconds to keep up with orders",2]]},
{t:"mcq", id:"L29q4", q:"Which explanation of how zero defects reduces waste shows real understanding?",
 opts:["Building quality into every step means no seats are scrapped, so the plastic and labour in them aren't wasted.",
       "Zero defects reduces waste because, under this strategy, the business produces zero defects in its products.",
       "Zero defects is one of the four lean strategies, along with the pull, one-piece flow and takt strategies.",
       "Zero defects means that the business aims for perfect products, which is very important for all businesses."],
 a:0, fb:"Only the first explains how. The second is circular, the third classifies, and the fourth is vague."},
{t:"word", id:"L29w1", q:"Production triggered by actual customer demand: ______", answers:["pull"], fb:"Pull."},
{t:"write", id:"L29x1", q:"Case: <i>SeatCo makes stadium seats in large batches and stores the unsold ones in a warehouse.</i> “Explain how SeatCo could use <b>two</b> lean strategies to reduce waste.” (4 marks)",
 model:"SeatCo could use pull, where production is triggered by actual customer orders. It would make seats only when a stadium places an order, so it would no longer overproduce, and the labour, time and warehouse space spent storing unsold seats would be saved. SeatCo could also use zero defects, building quality checks into every step so that no seats are produced with faults. This means the plastic and labour that go into faulty seats that must be scrapped would no longer be wasted.",
 checklist:["Two lean strategies, correctly named","Each one explained <b>without circular definition</b>","Shows <b>how</b> it cuts a specific waste at SeatCo","Doesn't confuse pull with JIT"]}
]},

/* ===================== LESSON 30 ===================== */
{ id:"L30", unit:"U3 AOS3", title:"CSR in operations", mins:15, dp:"U3.3.9",
  terms:["define","outline"],
  steps:[
{t:"teach", h:"Corporate social responsibility",
 body:`<p><b>Corporate social responsibility (CSR)</b> is a business going <b>beyond its legal obligations</b> to act in the interests of society and the environment, not only its owners.</p>
<p class="contrast"><b>The key phrase:</b> <i>beyond legal obligations</i>. Obeying environmental law is compliance; doing more than the law requires is CSR.</p>
<p>The 2023 examiners wanted a <b>general</b> definition when asked to define CSR, not just an example from the case.</p>`},
{t:"teach", h:"CSR in an operations system",
 body:`<p>The study design names two operations considerations:</p>
<p><b>1. Environmental sustainability of inputs:</b> choosing inputs that do less harm, such as recycled or sustainably sourced materials, renewable energy, suppliers with ethical and environmental standards, locally sourced materials.</p>
<p><b>2. Waste generated</b> from processes and from outputs: cutting emissions, energy use and waste in production; designing products and packaging that create less waste at the end of their life.</p>
<p class="non"><b>Examiner warning (2024):</b> when asked for a CSR strategy <b>in operations</b>, many students wrote about supporting staff who were leaving the business. That's HR, not operations.</p>`},
{t:"mcq", id:"L30q1", q:"Which is the best definition of corporate social responsibility?",
 opts:["A business going beyond its legal obligations to act for society and the environment",
       "A business obeying all of the environmental and workplace laws that apply to its operations",
       "A business using locally sourced timber to make its furniture rather than imported timber",
       "A business being socially responsible in the way it carries out its corporate activities"],
 a:0, fb:"The second is only legal compliance; the third is an example, not a definition; the fourth is circular."},
{t:"sort", id:"L30s1", q:"Which operations CSR consideration does each one address?",
 buckets:["Sustainable inputs","Waste from processes/outputs"],
 items:[["Buying cotton from certified organic farms",0],["Capturing and reusing heat from the kilns",1],["Switching to compostable packaging",1],["Powering the factory with solar energy",0],["Choosing suppliers that pay fair wages",0]]},
{t:"mcq", id:"L30q2", q:"A formal-wear <b>hire</b> business wants a CSR strategy in its operations. Which fits best?",
 opts:["Buy garments made from sustainable fabrics from ethical suppliers","Offer outplacement services to staff made redundant when a store closes","Switch to robotic sewing machines in its own garment factory","Meet only the minimum legal requirements on waste disposal"],
 a:0, fb:"Its inputs are the garments it buys. The second is HR, the third assumes it manufactures, and the fourth is compliance, not CSR."},
{t:"word", id:"L30w1", q:"CSR means going beyond ______ obligations.", answers:["legal","its legal","the legal"], fb:"Beyond legal obligations."},
{t:"mcq", id:"L30q3", q:"Recall Lesson 28. Reducing packaging supports CSR mainly because it:",
 opts:["cuts the amount of waste sent to landfill","raises the price customers pay for products","is required by law for every business","increases the stock that must be held"],
 a:0, fb:"Less packaging means less waste generated by outputs."},
{t:"write", id:"L30x1", q:"Case: <i>Timber Tables makes dining tables.</i> “Outline one CSR consideration for Timber Tables' operations system.” (2 marks)",
 model:"Timber Tables could consider the environmental sustainability of its inputs by buying only timber certified as coming from sustainably managed forests, going beyond its legal obligations to reduce harm to the environment.",
 checklist:["Names an operations CSR consideration (inputs or waste)","Applies it to Timber Tables specifically","Brief: about two sentences for 2 marks"]}
]},

/* ===================== LESSON 31 ===================== */
{ id:"L31", unit:"U3 AOS3", title:"Global considerations", mins:15, dp:"U3.3.10",
  terms:["examine (respond to a prompt)"],
  steps:[
{t:"teach", h:"Three global considerations",
 body:`<p>The 2025 examiners noted that some students didn't clearly distinguish these three. Each one sends a different part of operations overseas:</p>${DIAGRAM_GLOBAL}`},
{t:"teach", h:"Definitions",
 body:`<p><b>Global sourcing of inputs:</b> buying raw materials or components from overseas, then making the product in Australia. Example: importing fabric, then cutting and sewing it into clothes here.</p>
<p><b>Overseas manufacture:</b> the business carries out its <b>own manufacturing</b> at a location in another country, often where costs are lower, then brings the finished goods back. Example: a clothing business opens its own factory overseas.</p>
<p><b>Global outsourcing:</b> the business pays a <b>separate business overseas</b> to perform part of its operations, often a non-core function such as a call centre, distribution or marketing.</p>
<p class="contrast"><b>Minimal contrast:</b> overseas manufacture is the business's <i>own</i> operation abroad; global outsourcing uses <i>another business</i> abroad.</p>`},
{t:"mcq", id:"L31q1", q:"An Australian furniture maker imports Italian leather and upholsters sofas in Melbourne. This is:",
 opts:["Global sourcing of inputs","Overseas manufacture","Global outsourcing","Materials requirement planning"],
 a:0, fb:"Only the input comes from overseas; manufacturing is in Australia."},
{t:"mcq", id:"L31q2", q:"A bank pays a separate company in the Philippines to run its customer-support call centre. This is:",
 opts:["Global outsourcing","Overseas manufacture","Global sourcing of inputs","Online services"],
 a:0, fb:"Another business overseas performs part of the bank's operations."},
{t:"sort", id:"L31s1", q:"Which global consideration?",
 buckets:["Global sourcing","Overseas manufacture","Global outsourcing"],
 items:[["A shoe brand opens its own factory in Vietnam",1],["A bakery imports French flour",0],["A retailer pays an overseas firm to handle its online orders",2],["A car-parts maker buys steel from Korea for its Geelong plant",0]]},
{t:"teach", h:"Efficiency and effectiveness, and the prompt",
 body:`<table class="mc"><tr><th></th><th>Possible benefits</th><th>Possible drawbacks</th></tr>
<tr><td>Global sourcing</td><td>Cheaper or higher-quality inputs</td><td>Longer supply chains; exchange-rate and delay risks; emissions from transport</td></tr>
<tr><td>Overseas manufacture</td><td>Lower labour and production costs</td><td>Less control over quality; ethical concerns about labour standards; local job losses</td></tr>
<tr><td>Global outsourcing</td><td>Specialist provider; business can focus on core work</td><td>Less control; communication and time-zone problems; customer dissatisfaction</td></tr></table>
<p>Two warnings from 2025:</p>
<ul><li>Write about <b>efficiency</b> and <b>effectiveness</b> separately.</li>
<li>If the question opens with a short <b>prompt statement</b>, your answer must <b>refer to it</b>. Responses that ignored the statement could score at most 8 out of 10.</li></ul>`},
{t:"mcq", id:"L31q3", q:"A clothing brand moves production to its own factory overseas. Which is a possible <b>drawback</b>?",
 opts:["Less direct control over quality and labour","Higher wage costs than producing in Australia","It no longer needs any of its raw materials","It must now outsource its call centre as well"],
 a:0, fb:"Distance makes quality and labour standards harder to oversee."},
{t:"word", id:"L31w1", q:"Paying a separate overseas business to perform part of your operations: global ______", answers:["outsourcing"], fb:"Global outsourcing."},
{t:"mcq", id:"L31q4", q:"Recall Lesson 30. Overseas manufacture in a country with weak labour laws raises which concern?",
 opts:["Corporate social responsibility","Materials requirement planning","Master production schedule","Total Quality Management"],
 a:0, fb:"Going beyond legal minimums to protect workers is a CSR consideration."},
{t:"write", id:"L31x1", q:"“<i>Going global always makes operations more efficient.</i>” With reference to this statement, explain how global sourcing of inputs could affect the efficiency of a business's operations. (4 marks)",
 model:"Global sourcing of inputs is buying raw materials or components from overseas. It can improve efficiency, as the statement suggests, because the business may obtain inputs at a lower cost, for example cheaper fabric for a clothing maker, so it uses fewer resources (money) for the same output. However, the statement that it always improves efficiency is not correct. Long supply chains can mean delays, so production may stop while staff wait for materials, wasting labour time, and transport costs can rise. So global sourcing can improve efficiency, but not always.",
 checklist:["Defines or shows <b>global sourcing</b>","Explains an effect on <b>efficiency</b> (resources), not effectiveness","<b>Refers to the statement</b> (agrees and/or challenges “always”)"]}
]},

/* ===================== LESSON 32 ===================== */
{ id:"L32", unit:"U4 AOS1", title:"Business change: proactive and reactive", mins:15, dp:"U4.1.1–2",
  terms:["analyse"],
  steps:[
{t:"teach", h:"What business change is",
 body:`<p><b>Business change</b> is any alteration to the way a business operates: its strategies, structure, processes, products, technology or people. Change usually aims to improve performance or to respond to pressure from inside or outside the business.</p>
<p>Unit 4 asks three questions about change:</p>
<ol><li>How does a business know it needs to change? (KPIs)</li><li>What pushes for change, and what holds it back? (driving and restraining forces)</li><li>How should change be managed? (Force Field Analysis, Porter, and Unit 4 AOS 2)</li></ol>`},
{t:"teach", h:"Proactive vs reactive",
 body:`<p><b>Proactive approach:</b> the business <b>anticipates</b> future pressures or opportunities and changes <b>before</b> it is forced to.</p>
<p><b>Reactive approach:</b> the business changes <b>in response</b> to a pressure or problem that has <b>already</b> happened.</p>${DIAGRAM_PRORE}`},
{t:"mcq", id:"L32q1", q:"A bookshop notices online sales growing across its industry and launches its own website before its sales have fallen. This approach is:",
 opts:["Proactive","Reactive","Laissez-faire","Persuasive"],
 a:0, fb:"It changed in anticipation, before its own sales were affected."},
{t:"mcq", id:"L32q2", q:"After two quarters of falling sales caused by a new competitor, a gym cuts its prices. This approach is:",
 opts:["Reactive","Proactive","Consultative","Differentiation"],
 a:0, fb:"The gym changed in response to a problem that had already occurred."},
{t:"teach", h:"Advantages and disadvantages",
 body:`<table class="mc"><tr><th></th><th>Proactive</th><th>Reactive</th></tr>
<tr><td>Advantages</td><td>Gets ahead of competitors; time to plan the change carefully; can avoid problems altogether</td><td>Responds to a real, proven need; resources aren't spent on pressures that never arrive</td></tr>
<tr><td>Disadvantages</td><td>Predictions may be wrong, wasting resources; staff may resist a change with no obvious need</td><td>The business is already losing ground; change is rushed, often under stress; competitors may be ahead</td></tr></table>
<p class="sm muted">Why might managers take one approach or the other? Their attitude to risk, the resources available, the information they have, and how fast the industry is changing.</p>`},
{t:"mcq", id:"L32q3", q:"Which is a disadvantage of a <b>proactive</b> approach to change?",
 opts:["Predictions may be wrong, wasting resources on an unneeded change",
       "The business is already losing customers by the time it decides to change",
       "Change usually has to be rushed through under pressure from competitors",
       "The business always falls behind competitors who changed before it"],
 a:0, fb:"The other options are disadvantages of a reactive approach."},
{t:"sort", id:"L32s1", q:"Proactive or reactive?",
 buckets:["Proactive","Reactive"],
 items:[["Retraining staff in AI tools before competitors adopt them",0],
        ["Recalling a product after customer injuries are reported",1],
        ["Installing solar panels ahead of expected energy price rises",0],
        ["Improving safety training after a WorkSafe fine",1],
        ["Changing suppliers after repeated late deliveries",1]]},
{t:"teach", h:"Command term: analyse (change)",
 body:`<p>The outcome asks you to <b>analyse why</b> managers might take a proactive or reactive approach. Recall Lesson 7: <i>analyse</i> means show how the parts relate, including cause and effect.</p>
<p class="goodex">“Because the tech industry changes quickly, the manager took a proactive approach: waiting for sales to fall would mean competitors with newer products had already taken customers.”</p>
<p class="non">“A proactive approach has advantages and disadvantages.” (no cause and effect)</p>`},
{t:"word", id:"L32w1", q:"Changing in anticipation, before being forced to, is a ______ approach.", answers:["proactive"], fb:"Proactive."},
{t:"mcq", id:"L32q4", q:"Recall Lesson 5. Which factor most suggests a reactive change will need a more autocratic style?",
 opts:["Time: the change must happen quickly","Employees are highly experienced","The manager prefers sharing decisions","The task is complex and creative"],
 a:0, fb:"Reactive change is often urgent, and little time favours manager-centred styles."},
{t:"write", id:"L32x1", q:"Case: <i>OakLine Furniture has seen three years of rising sales but expects cheaper imports to arrive next year. Its manager is deciding whether to change now or wait.</i> “Analyse why OakLine's manager might take a proactive approach to change.” (3 marks)",
 model:"A proactive approach means changing in anticipation of a pressure, before it affects the business. OakLine's manager might take this approach because cheaper imports are expected next year; if OakLine waits until sales fall, competitors will already have taken customers. Changing now, while sales are strong, means OakLine has the profits and time to plan changes carefully, for example improving efficiency to lower costs, so it is better placed when the imports arrive.",
 checklist:["Shows what a <b>proactive</b> approach is","Gives a reason <b>linked to OakLine</b> (expected imports)","Shows <b>cause and effect</b> (because… so…)"]}
]},

/* ===================== LESSON 33 ===================== */
{ id:"L33", unit:"U4 AOS1", title:"Key performance indicators", mins:15, dp:"U4.1.3",
  terms:["define (no circular definitions)"],
  steps:[
{t:"teach", h:"What a KPI is",
 body:`<p>A <b>key performance indicator (KPI)</b> is a measure that managers track over time to assess how well a business is performing against its objectives.</p>
<p>KPIs are <b>sources of data</b>: a change in a KPI tells managers that something is going well, or that change may be needed. The study design names ten.</p>`},
{t:"teach", h:"Financial and market KPIs",
 body:`<table class="mc"><tr><th>KPI</th><th>What it measures</th></tr>
<tr><td><b>Percentage of market share</b></td><td>The business's sales as a percentage of total sales in its market</td></tr>
<tr><td><b>Net profit figures</b></td><td>What is left from revenue once <b>all</b> expenses have been paid, over a period</td></tr>
<tr><td><b>Number of sales</b></td><td>How many goods or services the business sold in a period</td></tr>
<tr><td><b>Number of website hits</b></td><td>How many visits the business's website received in a period</td></tr>
<tr><td><b>Number of customer complaints</b></td><td>How many complaints customers made in a period</td></tr></table>`},
{t:"teach", h:"Operations and people KPIs",
 body:`<table class="mc"><tr><th>KPI</th><th>What it measures</th></tr>
<tr><td><b>Rate of productivity growth</b></td><td>How fast output per unit of input (e.g. per worker hour) is rising or falling over time</td></tr>
<tr><td><b>Level of wastage</b></td><td>The amount of inputs and outputs discarded during production</td></tr>
<tr><td><b>Rates of staff absenteeism</b></td><td>The proportion of scheduled work time that staff are absent</td></tr>
<tr><td><b>Level of staff turnover</b></td><td>The proportion of staff who leave and must be replaced in a period</td></tr>
<tr><td><b>Number of workplace accidents</b></td><td>How many accidents or injuries occur at work in a period</td></tr></table>
<p class="non"><b>Circular (the 2025 examiners' example):</b> “the level of wastage is a measure of the total amount of waste.”</p>
<p class="goodex"><b>Better:</b> “the amount of inputs and outputs discarded during production.”</p>`},
{t:"mcq", id:"L33q1", q:"Which KPI measures the proportion of staff who leave and need to be replaced?",
 opts:["Level of staff turnover","Rates of staff absenteeism","Rate of productivity growth","Number of workplace accidents"],
 a:0, fb:"Absenteeism is staff being away from work, not leaving the business."},
{t:"mcq", id:"L33q2", q:"Which is the best definition of <b>net profit figures</b>?",
 opts:["What is left from revenue once all expenses are paid","The total amount of money from all the sales made","The profit that is left over after the business's net costs","The amount of money the business holds in the bank"],
 a:0, fb:"Revenue is the total from sales. The third option is circular. Net profit subtracts all expenses."},
{t:"sort", id:"L33s1", q:"Which KPI would best show each problem?",
 buckets:["Absenteeism","Wastage","Complaints","Website hits","Accidents"],
 items:[["Staff are often taking unplanned days off",0],
        ["Fewer people are visiting the online store",3],
        ["Two forklift injuries this month",4],
        ["Bins full of offcuts and spoiled stock",1],
        ["Customers phoning to report late deliveries",2]]},
{t:"teach", h:"Favourable or unfavourable?",
 body:`<p>A rise is not always good. Ask: <b>is this change favourable for the business?</b></p>
<table class="mc"><tr><th>A <b>rise</b> is usually favourable</th><th>A <b>rise</b> is usually unfavourable</th></tr>
<tr><td>Market share, net profit, productivity growth, number of sales, website hits</td><td>Absenteeism, staff turnover, wastage, customer complaints, workplace accidents</td></tr></table>`},
{t:"mcq", id:"L33q3", q:"A business's level of wastage rose from 3% to 7% of inputs. Why is this a concern?",
 opts:["More inputs are discarded, raising costs and reducing efficiency and profit","A higher level of wastage shows the business is selling more of its products","Wastage is a KPI that only matters to the business's environmental group","It means the business's market share must have fallen by four percentage points"],
 a:0, fb:"The 2025 examiners accepted reasons like rising costs (lower profit) and reduced efficiency."},
{t:"word", id:"L33w1", q:"KPI stands for key performance ______.", answers:["indicator","indicators"], fb:"Key performance indicator."},
{t:"mcq", id:"L33q4", q:"Recall Lesson 9. Which objective does a falling <b>level of staff turnover</b> most directly help?",
 opts:["To make a profit","To fulfil a social need","To meet a market need","To increase market share"],
 a:0, fb:"Fewer resignations means less spent on recruiting and training replacements: lower expenses, higher profit."},
{t:"write", id:"L33x1", q:"Case: <i>Green Bowl Meals' number of customer complaints has doubled this year.</i> “Explain why this change in KPI would concern Green Bowl Meals.” (3 marks)",
 model:"The number of customer complaints measures how many complaints customers make in a period. A doubling is unfavourable, as it suggests Green Bowl's meals or service are not meeting customer expectations. Dissatisfied customers may stop buying and switch to competitors, reducing Green Bowl's number of sales and market share and, in turn, its net profit.",
 checklist:["Shows what the KPI measures, without a <b>circular</b> definition","States that the change is <b>unfavourable</b>","Explains a <b>consequence</b> for Green Bowl (sales, market share, profit)"]}
]},

/* ===================== LESSON 34 ===================== */
{ id:"L34", unit:"U4 AOS1", title:"Interpreting KPI data", mins:15, dp:"U4.1.3",
  terms:["interpret"],
  steps:[
{t:"teach", h:"Command term: interpret",
 body:`<p><b>Interpret</b> means draw meaning from data and explain its significance. For KPI data, that usually means:</p>
<ol><li><b>Quote the data</b>: figures and dates from the graph or table</li><li>Say whether the trend is <b>favourable</b> or <b>unfavourable</b></li><li>Explain the <b>relationship</b> between KPIs: <b>how a change in one causes a change in the other</b></li><li>Link to the <b>case</b></li></ol>`},
{t:"teach", h:"Correlation is not enough",
 body:`<p>In 2024, students were given a graph of two KPIs and asked to explain the relationship. Most only said that the two moved together (“when one goes down, so does the other”). That is <b>correlation</b>.</p>
<p>The examiners wanted a <b>causal</b> explanation: <b>how</b> a change in one KPI leads to a change in the other.</p>
<p class="contrast"><b>Clue:</b> look at <b>which line moves first</b>. A change that comes first is more likely to be the cause.</p>`},
{t:"teach", h:"Read the graph", body:`${CHART_WEB}<p class="sm">Peak Paddle Hire rents kayaks. Almost all bookings are made on its website.</p>`},
{t:"mcq", id:"L34q1", q:"Using the graph, which KPI started falling first?",
 opts:["Website hits, from about March","Market share, from about March","Both started falling in exactly November","Neither KPI fell over the period shown"],
 a:0, fb:"Website hits drop sharply from March to May; market share holds at 12% until May and only then falls."},
{t:"mcq", id:"L34q2", q:"Which response best explains the <b>relationship</b> between the two KPIs?",
 opts:["Hits fell first (8000 to 2800); fewer visitors meant fewer bookings, so market share fell from 12% to 8%.",
       "Website hits and market share both fell over the year, showing they are correlated and move in the same direction.",
       "Website hits fell from 8000 to 2800, and market share also fell over the year from 12% down to 8% in November.",
       "Market share measures the percentage of total sales; website hits measures the number of visits to the website."],
 a:0, fb:"Only the first explains how one change caused the other, with data. The others give correlation, data without a link, or two definitions."},
{t:"mcq", id:"L34q3", q:"Is the trend in Peak Paddle's website hits favourable or unfavourable?",
 opts:["Unfavourable, because fewer potential customers are reaching the business","Favourable, because the website is now cheaper to run with fewer visitors","Favourable, because market share stayed at 12% until July","Neither, because website hits are not one of the KPIs"],
 a:0, fb:"For website hits, a fall is unfavourable: fewer visitors means fewer potential bookings."},
{t:"teach", h:"A second graph", body:`${CHART_WASTE}<p class="sm">Green Bowl Meals makes ready meals. Food waste is thrown out at the end of each day.</p>`},
{t:"mcq", id:"L34q4", q:"Which best interprets Green Bowl's graph?",
 opts:["Waste rose from Q2, then profit fell from Q3; discarded food is a cost, so profit fell to $120k.",
       "Net profit fell from $180k to $120k, and that fall caused the kilograms of food wasted to rise from Q2.",
       "Waste and net profit moved in opposite directions, which shows that the two KPIs are not connected.",
       "Waste stayed level throughout, so the fall in net profit must have another cause entirely, not waste."],
 a:0, fb:"Waste rose first and directly adds to costs, so it explains the later fall in profit. Moving in opposite directions can still be a strong relationship."},
{t:"sort", id:"L34s1", q:"Causal explanation or correlation only?",
 buckets:["Causal","Correlation only"],
 items:[["Both KPIs fell over the same period",1],
        ["More accidents meant more staff off injured, raising absenteeism",0],
        ["Complaints rose and sales fell at the same time",1],
        ["Higher turnover meant more inexperienced staff, so wastage rose",0]]},
{t:"word", id:"L34w1", q:"Two KPIs moving together, without explaining why, shows only ______.", answers:["correlation","a correlation"], fb:"Correlation."},
{t:"write", id:"L34x1", q:"Use the Peak Paddle Hire graph. “Interpret the relationship between Peak Paddle Hire's website hits and its percentage of market share.” (3 marks)",
 model:"Website hits fell unfavourably from about 8000 in January to 2800 in November, while market share stayed at 12% until May and then fell to 8%. Because website hits fell first, the fall in visits is likely to have caused the fall in market share. Since almost all bookings are made online, fewer visitors meant fewer kayak bookings, so Peak Paddle's sales fell relative to competitors, reducing its share of the market.",
 checklist:["Quotes <b>data</b> from the graph","Notes the trend is <b>unfavourable</b>","Explains a <b>causal</b> link (which moved first, and how)","Links to <b>Peak Paddle</b> (online bookings)"]}
]},

/* ===================== LESSON 35 ===================== */
{ id:"L35", unit:"U4 AOS1", title:"Driving forces for change", mins:15, dp:"U4.1.5",
  terms:["explain (why it drives change)"],
  steps:[
{t:"teach", h:"What a driving force is",
 body:`<p>A <b>driving force</b> is any pressure that <b>supports, encourages or starts</b> change in a business. The study design names eleven. They are easier to remember in three groups.</p>
<p><b>People:</b> owners, managers, employees</p>
<p><b>Outside pressures:</b> competitors, legislation, globalisation, technology, innovation, societal attitudes</p>
<p><b>Financial aims:</b> pursuit of profit, reduction of costs</p>`},
{t:"teach", h:"People as driving forces",
 body:`<p><b>Owners:</b> may push for change to increase their return, e.g. shareholders demanding higher dividends.</p>
<p><b>Managers:</b> may introduce change to meet objectives, or a new manager may bring new ideas.</p>
<p><b>Employees:</b> may suggest better ways of working, or push for changes to conditions.</p>`},
{t:"teach", h:"Outside pressures and financial aims",
 body:`<table class="mc"><tr><th>Force</th><th>How it drives change</th></tr>
<tr><td><b>Competitors</b></td><td>A rival's lower prices or new products force a response to protect sales and market share</td></tr>
<tr><td><b>Legislation</b></td><td>New laws require the business to change, e.g. new packaging or safety rules</td></tr>
<tr><td><b>Globalisation</b></td><td>Overseas markets offer opportunities; overseas competitors add pressure</td></tr>
<tr><td><b>Technology</b></td><td>New technology offers more efficient processes, or makes old ones obsolete</td></tr>
<tr><td><b>Innovation</b></td><td>New products or methods, created inside or outside the business</td></tr>
<tr><td><b>Societal attitudes</b></td><td>Changing values and trends change what customers want, e.g. demand for sustainable products</td></tr>
<tr><td><b>Pursuit of profit</b></td><td>The aim of increasing profit drives changes that raise revenue or cut costs</td></tr>
<tr><td><b>Reduction of costs</b></td><td>Pressure to lower expenses drives changes such as automation or new suppliers</td></tr></table>`},
{t:"mcq", id:"L35q1", q:"Customers increasingly refuse to buy products in single-use plastic, so a snack maker switches to compostable packaging. The driving force is:",
 opts:["Societal attitudes","Legislation","Globalisation","Organisational inertia"],
 a:0, fb:"Changing customer values, not a law, drove the change. Organisational inertia is a restraining force."},
{t:"mcq", id:"L35q2", q:"A new state law requires all cafés to stop using plastic straws. For a café, this driving force is:",
 opts:["Legislation","Societal attitudes","Competitors","Innovation"],
 a:0, fb:"The change is legally required."},
{t:"sort", id:"L35s1", q:"Which driving force?",
 buckets:["Competitors","Technology","Globalisation","Owners","Reduction of costs"],
 items:[["A rival opens next door with lower prices",0],
        ["Shareholders vote for a new strategy at the AGM",3],
        ["Cheap overseas sellers start shipping into Australia",2],
        ["New AI software can process invoices automatically",1],
        ["Energy bills double, so the business seeks savings",4]]},
{t:"teach", h:"Explaining a force",
 body:`<p>Naming the force isn't enough. Show <b>how</b> it creates pressure for the <b>specific change</b> in the case.</p>
<p class="non">“Competitors are a driving force because they affect the business.”</p>
<p class="goodex">“A rival gym opened nearby with $10 memberships, and FitHub's sales have fallen 15%. To win back members, FitHub is pressured to change, e.g. by adding classes the rival doesn't offer.”</p>
<p>Choose the force that best fits the <b>evidence</b>. If the case is about a new law, it's <i>legislation</i>, not <i>pursuit of profit</i>.</p>`},
{t:"mcq", id:"L35q3", q:"Which best explains technology as a driving force for a bank closing branches?",
 opts:["Most customers now bank on apps, so branches see few visitors; this pushes the bank to close them.",
       "Technology is a driving force because it is always changing and businesses need to keep up with new trends in it.",
       "Technology is one of the eleven driving forces for change in the study design, along with competitors and owners.",
       "Technology affects all banks, so this bank has to change its branches because of technology in its industry."],
 a:0, fb:"Only the first shows how the force creates pressure for this particular change."},
{t:"word", id:"L35w1", q:"Changing values, beliefs and trends in society are called societal ______.", answers:["attitudes"], fb:"Societal attitudes."},
{t:"mcq", id:"L35q4", q:"Recall Lesson 32. A business that adopts new technology <b>before</b> competitors force it to is taking which approach?",
 opts:["Proactive","Reactive","Autocratic","Persuasive"],
 a:0, fb:"Changing in anticipation is proactive."},
{t:"write", id:"L35x1", q:"Case: <i>Fresh Fold Laundries' energy bills have risen 40% in a year. It is considering installing solar panels and new energy-efficient machines.</i> “Explain one driving force for this change at Fresh Fold Laundries.” (3 marks)",
 model:"One driving force is the reduction of costs. Fresh Fold's energy bills have risen by 40%, which increases its expenses and reduces its profit. Installing solar panels and energy-efficient machines would lower its energy costs over time, so the pressure to reduce these rising costs encourages Fresh Fold to make the change.",
 checklist:["Names a driving force that <b>fits the evidence</b>","Uses case <b>detail</b> (40% rise in energy bills)","Explains <b>how</b> it creates pressure for <b>this</b> change"]}
]},

/* ===================== LESSON 36 ===================== */
{ id:"L36", unit:"U4 AOS1", title:"Restraining forces", mins:15, dp:"U4.1.6",
  terms:["explain (why and how)"],
  steps:[
{t:"teach", h:"What a restraining force is",
 body:`<p>A <b>restraining force</b> is any pressure that <b>prevents, slows or resists</b> change. The study design names six:</p>
<table class="mc"><tr><th>Force</th><th>How it restrains change</th></tr>
<tr><td><b>Managers</b></td><td>May resist change that threatens their position or power, or that they doubt will work</td></tr>
<tr><td><b>Employees</b></td><td>May resist because of fear of job loss, having to learn new skills, or changes to conditions</td></tr>
<tr><td><b>Time</b></td><td>Change takes time to plan, train for and implement, and time spent on it can't be spent elsewhere</td></tr>
<tr><td><b>Organisational inertia</b></td><td>The tendency of the business as a whole to keep doing things the way they've always been done</td></tr>
<tr><td><b>Legislation</b></td><td>Laws may prevent or delay a change, e.g. approvals, consultation or redundancy requirements</td></tr>
<tr><td><b>Financial considerations</b></td><td>The cost of change, and whether the business can afford it</td></tr></table>`},
{t:"teach", h:"Some forces can push both ways",
 body:`<p class="contrast">Managers, employees and legislation are both <b>driving</b> and <b>restraining</b> forces. Which one they are depends on the case.</p>
<p><b>Employees as driving:</b> staff suggest a better rostering system.</p>
<p><b>Employees as restraining:</b> staff resist the new system because they fear losing shifts.</p>`},
{t:"mcq", id:"L36q1", q:"A hospital's plan to move to a new records system stalls because “we've used paper files for 40 years and they work fine” is the attitude across the whole hospital. This is:",
 opts:["Organisational inertia","Financial considerations","Legislation","Time"],
 a:0, fb:"A business-wide tendency to stick with existing ways is organisational inertia."},
{t:"mcq", id:"L36q2", q:"A council must legally consult residents for six months before a factory can expand. For the factory, this is a restraining force of:",
 opts:["Legislation","Organisational inertia","Managers","Societal attitudes"],
 a:0, fb:"The law delays the change."},
{t:"teach", h:"Employees vs organisational inertia",
 body:`<p>In 2024, students often named “employees” and “organisational inertia” as their two forces but didn't show how they differ.</p>
<p><b>Employees:</b> specific people resisting for <b>their own reasons</b>, e.g. fear of redundancy, or having to retrain.</p>
<p><b>Organisational inertia:</b> the <b>whole business's</b> settled habits, systems and culture that make any change slow, even if no one actively opposes it.</p>
<p>The examiners also wanted students to explain both <b>why</b> the force exists and <b>how</b> it limits the change. “It will take a long time” is not enough for <i>time</i>.</p>`},
{t:"mcq", id:"L36q3", q:"Which explains <b>time</b> as a restraining force most fully?",
 opts:["Staff need four weeks' training in the busy season, so starting now would hurt service; the change is delayed.",
       "Time is a restraining force because the change will take a long time to be completed by the business and its staff.",
       "Time is one of the six restraining forces, along with managers, employees, inertia, legislation and finance.",
       "The change will take time, so time is a restraining force for the business that is making this change."],
 a:0, fb:"Only the first explains why time is a problem and how it holds the change back."},
{t:"sort", id:"L36s1", q:"Driving force or restraining force here?",
 buckets:["Driving","Restraining"],
 items:[["Staff propose a new app to cut paperwork",0],
        ["Staff refuse to use the new app for fear of being monitored",1],
        ["A new law requires all invoices to be electronic",0],
        ["The new system would cost more than the business's cash reserves",1],
        ["“That's how we've always done it” across every department",1]]},
{t:"word", id:"L36w1", q:"A whole business's tendency to keep doing things the old way: organisational ______.", answers:["inertia"], fb:"Organisational inertia."},
{t:"mcq", id:"L36q4", q:"Recall Lesson 35. Which force appears on <b>both</b> the driving and the restraining lists?",
 opts:["Legislation","Competitors","Organisational inertia","Globalisation"],
 a:0, fb:"Managers, employees and legislation appear on both lists."},
{t:"write", id:"L36x1", q:"Case: <i>Allbright Stationery plans to close four of its six stores and move to online sales. The new website will cost $200 000.</i> “Explain two restraining forces for this change.” (4 marks)",
 model:"One restraining force is employees. Closing four stores means many staff may be made redundant, so employees may resist the change, for example by lowering their effort or opposing the closures, because it threatens their job and financial security. This slows Allbright's change. Another restraining force is financial considerations. The website will cost $200 000, a large expense that reduces Allbright's profit in the short term, so managers may hesitate or delay the change until they are sure the business can afford it.",
 checklist:["Two <b>different</b> restraining forces from the study design","For each, <b>why</b> it exists (case evidence)","For each, <b>how</b> it slows or prevents the change"]}
]},

/* ===================== LESSON 37 ===================== */
{ id:"L37", unit:"U4 AOS1", title:"Lewin's Force Field Analysis", mins:15, dp:"U4.1.4",
  terms:["explain (apply a theory)"],
  steps:[
{t:"teach", h:"The big idea",
 body:`<p><b>Lewin's Force Field Analysis</b> is a tool managers use <b>before</b> deciding whether to go ahead with a change. It weighs the driving forces against the restraining forces. Change can go ahead only when the driving forces are stronger.</p>${DIAGRAM_FFA}`},
{t:"teach", h:"The principles, VCAA's way",
 body:`<p>The study design names four principles: <b>weighting, ranking, implementing a response</b> and <b>evaluating the response</b>.</p>
<p class="non"><b>The 2025 examiners were emphatic:</b> <b>all</b> of these happen <b>before the change begins</b>. Many online sources describe FFA differently; the exam follows the study design.</p>${DIAGRAM_FFA_STEPS}`},
{t:"teach", h:"Two traps",
 body:`<p><b>“Implementing a response”</b> does <b>not</b> mean starting the change. It means acting to <b>strengthen driving forces and weaken restraining forces</b>, e.g. securing a bank loan to reduce the financial restraining force, or explaining the change to staff to reduce their resistance.</p>
<p><b>“Evaluating the response”</b> does <b>not</b> mean checking whether the change worked. It means re-checking the forces to see whether the driving forces are now strong enough for the change to <b>begin</b>.</p>`},
{t:"mcq", id:"L37q1", q:"In Force Field Analysis, what does <b>implementing a response</b> mean?",
 opts:["Strengthening driving and weakening restraining forces, before the change",
       "Starting the change once the manager has decided that it should go ahead",
       "Asking employees for their response to the change after it has been made",
       "Measuring KPIs after the change to see whether it achieved its objectives"],
 a:0, fb:"Per the 2025 report, it's about shifting the balance of forces, not commencing the change."},
{t:"mcq", id:"L37q2", q:"In Force Field Analysis, what does <b>evaluating the response</b> mean?",
 opts:["Checking whether driving forces now outweigh restraining ones","Checking whether the change succeeded once it was completed","Asking customers to evaluate the business's new product","Reviewing staff performance through formal annual appraisals"],
 a:0, fb:"It's an evaluation of whether conditions now suit the change beginning."},
{t:"mcq", id:"L37q3", q:"A manager gives each force a score from 1 to 5 for its strength. Which principle is this?",
 opts:["Weighting","Ranking","Implementing a response","Evaluating the response"],
 a:0, fb:"Assigning a strength score is weighting. Ranking then orders the forces and compares the two sides."},
{t:"sort", id:"L37s1", q:"Which FFA principle is the manager applying?",
 buckets:["Weighting","Ranking","Implementing a response","Evaluating the response"],
 items:[["Scoring “competitors” 5 and “time” 2",0],
        ["Deciding finance is the strongest restraining force",1],
        ["Getting a loan pre-approved to weaken the finance force",2],
        ["Rescoring the forces after the loan is approved",3]]},
{t:"mcq", id:"L37q4", q:"Using the diagram, driving forces total 10 and restraining forces total 9. Under VCAA's interpretation, what should the manager do next?",
 opts:["Act to widen the gap, then re-check before starting","Begin the change immediately, since 10 is more than 9","Abandon the change, since the forces are almost equal","Start the change, then evaluate whether it was successful"],
 a:0, fb:"With such a narrow margin, a sensible manager would implement a response and re-evaluate before starting. Evaluating after the change is not what FFA's evaluation means."},
{t:"word", id:"L37w1", q:"Giving each force a numerical score for its strength is ______.", answers:["weighting"], fb:"Weighting."},
{t:"write", id:"L37x1", q:"Case: <i>Maxi Bowl, a bowling alley, is thinking about replacing its lanes. Market share has fallen from 30% to 20%, but staff are nervous, and the new lanes are expensive.</i> “Explain how Maxi Bowl's manager could apply <b>two</b> principles of Lewin's Force Field Analysis before deciding to make this change.” (4 marks)",
 model:"First, the manager could apply weighting by identifying the driving and restraining forces and scoring each one's strength, for example giving the fall in market share from 30% to 20% a 5, financial considerations a 4 and employees a 3. Then the manager could implement a response to strengthen the driving forces and weaken the restraining forces before the change begins, for example securing a bank loan in advance to weaken the financial restraining force and explaining to staff how the new lanes will help the business, to reduce their resistance. Only when the driving forces are stronger would the change begin.",
 checklist:["Two principles from the study design, <b>correctly</b> explained","Every step happens <b>before</b> the change begins","Linked to <b>Maxi Bowl</b> (market share, staff, cost)"]}
]},

/* ===================== LESSON 38 ===================== */
{ id:"L38", unit:"U4 AOS1", title:"Porter's Generic Strategies", mins:15, dp:"U4.1.7",
  terms:["discuss (linked to a KPI)"],
  steps:[
{t:"teach", h:"Strategic management",
 body:`<p><b>Strategic management</b> is setting long-term objectives and choosing the strategies to achieve them, to position the business for the future.</p>
<p><b>Porter's Generic Strategies</b> say a business gains a competitive advantage in one of two ways. The study design names these two approaches:</p>${DIAGRAM_PORTER}`},
{t:"teach", h:"The two approaches",
 body:`<p><b>Lower cost (cost leadership):</b> the business aims to produce at the <b>lowest cost in its industry</b>, through efficiency, scale, cheaper inputs or technology. It can then charge lower prices than rivals and win sales, or charge similar prices and earn a higher profit margin.</p>
<p><b>Differentiation:</b> the business offers goods or services that are <b>unique</b> or clearly <b>better</b> in a way customers value: quality, design, features, service or brand. Customers will pay a <b>premium price</b> and are more loyal.</p>
<p class="contrast"><b>Minimal contrast:</b> both seek competitive advantage. Lower cost competes on <i>cost and price</i>; differentiation competes on <i>uniqueness and value</i>.</p>`},
{t:"mcq", id:"L38q1", q:"A supermarket chain buys in huge volumes, uses self-checkouts and offers a limited range so it can sell at the lowest prices. This is:",
 opts:["Lower cost","Differentiation","Global outsourcing","Total Quality Management"],
 a:0, fb:"Everything is aimed at lowest costs, allowing the lowest prices."},
{t:"mcq", id:"L38q2", q:"A local chocolatier uses rare single-origin cocoa, handmade designs and charges twice the supermarket price. This is:",
 opts:["Differentiation","Lower cost","Just in Time","Reactive change"],
 a:0, fb:"Unique, high-value products that justify a premium price: differentiation."},
{t:"teach", h:"Advantages and disadvantages",
 body:`<table class="mc"><tr><th></th><th>Lower cost</th><th>Differentiation</th></tr>
<tr><td>Advantages</td><td>Attracts price-sensitive customers, raising sales and market share; hard for higher-cost rivals to match</td><td>Premium prices; loyal customers who are less likely to switch</td></tr>
<tr><td>Disadvantages</td><td>Rivals may cut costs too, causing price wars; cost-cutting can reduce quality</td><td>Expensive to develop and maintain; rivals may copy the feature, removing the uniqueness</td></tr></table>
<p>The 2024 examiners asked students to discuss differentiation for a frozen-food business, linked to <b>number of sales</b>. Common errors: no disadvantages, only defining differentiation, and no link to sales.</p>`},
{t:"mcq", id:"L38q3", q:"Which is a disadvantage of <b>differentiation</b>?",
 opts:["Competitors may copy the unique feature, so the advantage is lost","It attracts only customers who are looking for the lowest prices","It requires the business to have the lowest costs in its industry","Customers become less loyal because the product is very unique"],
 a:0, fb:"Copying is a key risk. The second and third describe lower cost; the fourth is the opposite of what happens."},
{t:"sort", id:"L38s1", q:"Lower cost or differentiation?",
 buckets:["Lower cost","Differentiation"],
 items:[["A budget airline with no free meals or luggage",0],
        ["A car maker known for luxury interiors and service",1],
        ["A clothing brand using organic fabric and a distinctive design",1],
        ["A furniture chain with flat-pack, self-assembly products",0]]},
{t:"mcq", id:"L38q4", q:"In a <i>discuss</i> question about differentiation linked to <b>number of sales</b>, which point is best?",
 opts:["Unique products attract loyal customers who keep buying, raising the number of sales over time.",
       "Differentiation is when a business offers products that are unique or better in some valued way.",
       "Differentiation is one of the two approaches to strategic management in Porter's Generic Strategies.",
       "Differentiation can be very expensive, but overall it is the best strategy for any business to use."],
 a:0, fb:"Only the first gives an advantage linked to the KPI named in the question."},
{t:"word", id:"L38w1", q:"Porter's approach of offering something unique that customers value: ______", answers:["differentiation"], fb:"Differentiation."},
{t:"mcq", id:"L38q5", q:"Recall Lesson 35. A rival's new low prices pressure a business to change. Which driving force is this?",
 opts:["Competitors","Innovation","Legislation","Owners"],
 a:0, fb:"Pressure from rival businesses is the competitors driving force."},
{t:"write", id:"L38x1", q:"Case: <i>Hilltop Honey sells honey in supermarkets, where cheap imported honey is taking its customers.</i> “Discuss the use of Porter's differentiation approach to increase Hilltop Honey's number of sales.” (4 marks)",
 model:"An advantage of differentiation is that Hilltop could promote its honey as unique, for example locally produced, raw and single-origin, which imported honey cannot match. Customers who value this would pay a premium price and stay loyal, increasing Hilltop's number of sales. Another advantage is that, because it isn't competing on price, it avoids a price war with the cheap imports. However, a disadvantage is that developing and marketing a premium brand is expensive. Another disadvantage is that competitors could also promote local honey, reducing Hilltop's uniqueness and so its sales.",
 checklist:["At least one <b>advantage</b> and one <b>disadvantage</b>","Each linked to <b>number of sales</b>","Linked to <b>Hilltop Honey</b> (local, imports)","No judgement needed for <i>discuss</i>"]}
]},

/* ===================== LESSON 39 ===================== */
{ id:"L39", unit:"U4 AOS2", title:"Leadership in change", mins:15, dp:"U4.2.1",
  terms:["discuss (importance)"],
  steps:[
{t:"teach", h:"Why leadership matters in change",
 body:`<p>Recall Lesson 6: <b>leadership</b> is the ability to influence, inspire and guide others to work towards the business's objectives.</p>
<p>Change is unsettling. Staff may fear for their jobs, doubt the change will work, or simply prefer the old way. The study design asks you to know <b>why leadership is important</b> in managing change. Effective leaders:</p>
<ul><li><b>set a clear direction</b>: explain where the business is going and why the change is needed</li>
<li><b>inspire and motivate</b> staff to commit to the change</li>
<li><b>build trust</b>, so staff believe the reasons and accept short-term disruption</li>
<li><b>model the new behaviour</b> themselves</li>
<li><b>listen to concerns</b> and support staff through it</li></ul>`},
{t:"teach", h:"With and without leadership",
 body:`<p class="contrast"><b>Minimal contrast:</b> the same new rostering system is introduced at two stores.</p>
<p class="goodex"><b>Store A:</b> the manager explains the KPI data showing long customer waits, answers questions, uses the new roster herself first, and checks in with staff weekly. Staff accept it within a month.</p>
<p class="non"><b>Store B:</b> the manager emails the new roster with no explanation. Staff complain, swap shifts back informally, and the old patterns return.</p>
<p>The change was identical. The leadership was the difference.</p>`},
{t:"mcq", id:"L39q1", q:"Which action best shows effective leadership during a change?",
 opts:["Explaining why the change is needed and listening to staff concerns","Emailing the new procedure to staff with no further explanation","Leaving staff to work out for themselves why the change matters","Waiting until the change is complete before telling staff about it"],
 a:0, fb:"Leaders set direction, build understanding and listen. The other actions leave staff uncertain, which increases resistance."},
{t:"mcq", id:"L39q2", q:"Why is building trust important for a leader during change?",
 opts:["Staff who trust the leader more readily accept short-term disruption","Trust means the leader no longer needs to explain any of the changes","Trust allows the leader to ignore the KPIs that showed a need for change","Staff who trust the leader will never have concerns about the change"],
 a:0, fb:"Trust makes staff believe the reasons and stick with the change through its difficult early stages."},
{t:"sort", id:"L39s1", q:"Effective or ineffective leadership during change?",
 buckets:["Effective","Ineffective"],
 items:[["Using the new software herself before asking staff to",0],
        ["Announcing a restructure by email late on a Friday",1],
        ["Sharing the falling sales figures that triggered the change",0],
        ["Refusing to answer questions about job security",1],
        ["Holding weekly check-ins during the changeover",0]]},
{t:"teach", h:"Leadership vs management style",
 body:`<p>Leadership is a <b>skill</b> that can be used under <b>any</b> style (Lesson 7). A persuasive manager uses leadership to sell the change; a participative manager uses it to guide the group to a shared decision about the change.</p>
<p>In a <i>discuss</i> question about leadership, give its importance (advantages) <b>and</b> its limits (disadvantages). For example: strong leadership can't make up for a change that is poorly planned or under-funded, and staff may come to depend on one leader.</p>`},
{t:"word", id:"L39w1", q:"The ability to influence and inspire others towards objectives: ______", answers:["leadership"], fb:"Leadership."},
{t:"mcq", id:"L39q3", q:"Recall Lesson 36. Which restraining force can strong leadership most directly reduce?",
 opts:["Employees","Legislation","Time","Financial considerations"],
 a:0, fb:"Leaders can reduce employee resistance through explanation, trust and support. Laws, time and costs are less affected by leadership."},
{t:"write", id:"L39x1", q:"Case: <i>Coastline Credit Union is replacing its branch tellers with digital service kiosks. Staff are anxious.</i> “Explain the importance of leadership in managing this change.” (3 marks)",
 model:"Leadership is the ability to influence and inspire others towards the business's objectives. At Coastline, staff are anxious about the kiosks, so a leader who clearly explains why the change is needed, for example by sharing data showing most members now bank online, can build understanding and trust. This reduces resistance and motivates staff to support the change, such as helping members use the kiosks, so the change is more likely to succeed.",
 checklist:["Shows what <b>leadership</b> is","Links to the case (anxious staff, kiosks)","Explains <b>why</b> it matters (reduces resistance, builds commitment)"]}
]},

/* ===================== LESSON 40 ===================== */
{ id:"L40", unit:"U4 AOS2", title:"Strategies to respond to KPIs: people and resources", mins:15, dp:"U4.2.2",
  terms:["propose and justify (linked to a KPI)"],
  steps:[
{t:"teach", h:"Twelve strategies",
 body:`<p>The study design lists twelve management strategies to <b>respond to KPIs</b> and/or <b>seek new business opportunities</b>. You already know many of them from Unit 3. This lesson covers the people and resource strategies:</p>
<ul><li>staff training</li><li>staff motivation</li><li>change in management styles or management skills</li><li>cost cutting</li><li>redeployment of resources (natural, labour and capital)</li></ul>
<p>Next lesson covers the operations and global strategies.</p>`},
{t:"teach", h:"The people strategies",
 body:`<p><b>Staff training</b> (Lesson 16): improve skills, for example so staff can use new equipment, reducing errors and wastage.</p>
<p><b>Staff motivation</b> (Lessons 10–15): use theories and strategies such as performance-related pay or career advancement to lift effort, and reduce absenteeism and turnover.</p>
<p><b>Change in management styles or skills</b> (Lessons 4–7): for example, moving from autocratic to consultative to rebuild morale, or improving communication.</p>`},
{t:"teach", h:"Cost cutting and redeployment",
 body:`<p><b>Cost cutting:</b> reducing the business's expenses, for example cheaper suppliers, renegotiating rent, reducing energy use, or reducing staff numbers. It can lift net profit quickly, but cutting too deep can harm quality, morale and customer service.</p>
<p><b>Redeployment of resources:</b> moving the business's existing resources to where they are more useful:</p>
<ul><li><b>Natural</b>: e.g. shifting land from a low-value crop to a high-value one</li>
<li><b>Labour</b>: e.g. moving staff from a closing branch to the online-orders team</li>
<li><b>Capital</b>: e.g. moving machinery or money from a declining product line to a growing one</li></ul>
<p class="contrast"><b>Minimal contrast:</b> cost cutting <i>removes</i> resources or spending; redeployment <i>moves</i> resources the business already has.</p>`},
{t:"mcq", id:"L40q1", q:"A bank closes two branches and moves those tellers into its growing home-loans team. Which strategy is this?",
 opts:["Redeployment of labour","Cost cutting of labour","Staff motivation","Change in management style"],
 a:0, fb:"The staff were moved to where they are more useful, not removed: redeployment of labour."},
{t:"mcq", id:"L40q2", q:"A winery replants half its vineyard from a grape with falling demand to one that sells at a premium. Which resource is being redeployed?",
 opts:["Natural","Labour","Capital","Financial"],
 a:0, fb:"Land is a natural resource."},
{t:"teach", h:"Matching a strategy to the KPI",
 body:`<p>Strategies are chosen to <b>respond to a KPI</b>. A strong answer links the strategy to the KPI in the case.</p>
<table class="mc"><tr><th>KPI problem</th><th>Strategies that fit</th></tr>
<tr><td>High staff turnover or absenteeism</td><td>Staff motivation; change in management style</td></tr>
<tr><td>Rising workplace accidents</td><td>Staff training (e.g. safety training)</td></tr>
<tr><td>Falling net profit</td><td>Cost cutting; redeployment to profitable areas</td></tr>
<tr><td>High wastage</td><td>Staff training; (next lesson) lean, quality</td></tr></table>`},
{t:"sort", id:"L40s1", q:"Which strategy best responds to each KPI problem?",
 buckets:["Staff training","Staff motivation","Cost cutting"],
 items:[["Accidents have doubled since new forklifts arrived",0],
        ["Staff turnover rose from 10% to 30%",1],
        ["Net profit fell as energy bills soared",2],
        ["Absenteeism is high and staff say they feel unrecognised",1]]},
{t:"mcq", id:"L40q3", q:"Which is a risk of <b>cost cutting</b>?",
 opts:["Cutting too deeply can harm quality, morale and service","It always reduces the business's net profit in the short term","It requires moving the business's land to a different use","It can only be used by businesses that have no employees"],
 a:0, fb:"Cost cutting usually lifts profit in the short term; the risk is damage to quality and morale."},
{t:"word", id:"L40w1", q:"Moving existing resources to where they are more useful is ______ of resources.", answers:["redeployment","redeploying"], fb:"Redeployment of resources."},
{t:"write", id:"L40x1", q:"Case: <i>Brightside Hotels' staff turnover has risen from 12% to 35% in a year. Exit surveys say managers never ask staff for ideas.</i> “Propose and justify one management strategy to respond to this KPI.” (4 marks)",
 model:"Brightside should change its management style from autocratic to consultative. Managers would hold regular team meetings to ask staff for ideas on rosters and guest service before making decisions. This is justified because exit surveys show staff left because they were never asked for ideas, so consulting them addresses the actual cause. Staff who feel valued are more motivated and less likely to resign, so the level of staff turnover should fall, reducing the cost of recruiting and training replacements.",
 checklist:["<b>Proposes</b> a strategy from the study design and what it involves","Links it to the <b>KPI</b> (staff turnover)","<b>Justifies</b> with case evidence (exit surveys)"]}
]},

/* ===================== LESSON 41 ===================== */
{ id:"L41", unit:"U4 AOS2", title:"Strategies to respond to KPIs: operations and global", mins:15, dp:"U4.2.2",
  terms:["evaluate (a strategy)"],
  steps:[
{t:"teach", h:"The remaining strategies",
 body:`<p>The other seven strategies are mostly ones you met in operations (Unit 3 AOS 3):</p>
<table class="mc"><tr><th>Strategy</th><th>Unit 3 lesson</th></tr>
<tr><td>Increased investment in technology</td><td>25</td></tr>
<tr><td>Improving quality in production</td><td>27</td></tr>
<tr><td>Initiating lean production techniques</td><td>29</td></tr>
<tr><td>Global sourcing of inputs; overseas manufacture; global outsourcing</td><td>31</td></tr>
<tr><td><b>Innovation</b></td><td>new here</td></tr></table>
<p><b>Innovation:</b> creating and introducing <b>new or significantly improved</b> products, services or processes. It can be a response to falling sales or market share, or a way to seize a new opportunity.</p>`},
{t:"mcq", id:"L41q1", q:"A sunscreen maker develops the first reef-safe spray in its market to win back falling sales. Which strategy is this?",
 opts:["Innovation","Cost cutting","Redeployment of capital","Global outsourcing"],
 a:0, fb:"Creating a new product is innovation."},
{t:"sort", id:"L41s1", q:"Which strategy best responds to each KPI problem?",
 buckets:["Improving quality","Lean production","Investment in technology","Innovation"],
 items:[["Customer complaints about faulty products have tripled",0],
        ["Warehouses are full of unsold stock made in advance",1],
        ["Productivity growth has stalled because work is done by hand",2],
        ["Market share is falling as rivals launch new products",3]]},
{t:"teach", h:"Evaluating a strategy",
 body:`<p>Recall Lesson 5: <b>evaluate</b> means weigh up strengths and weaknesses, then make a <b>judgement backed by evidence</b>.</p>
<p>For a change strategy, a useful structure:</p>
<ol><li>What the strategy would involve, in the case</li><li>A strength, linked to the <b>KPI</b></li><li>A <b>different</b> weakness</li><li>A judgement: is it an effective response, given the case evidence?</li></ol>
<p class="goodex">“Overall, investing in an automated line is effective for SnapFit, because its productivity growth has stalled at 0% and it has the cash reserves to fund the machinery, though staff will need training.”</p>`},
{t:"mcq", id:"L41q2", q:"Which is the strongest judgement for an <i>evaluate</i> question on global outsourcing at a call centre?",
 opts:["Overall it's effective: complaints stay low and costs fall 30%, lifting net profit.",
       "Overall global outsourcing has more strengths than weaknesses, so it is the right strategy to use.",
       "Overall I think global outsourcing is good, because many large businesses decide to use it now.",
       "Overall global outsourcing has some strengths and some weaknesses that the business should weigh."],
 a:0, fb:"Only the first gives a judgement backed by case evidence."},
{t:"mcq", id:"L41q3", q:"A business's level of wastage has risen sharply. Which strategy most directly targets this KPI?",
 opts:["Initiating lean production techniques","Global outsourcing of its call centre","Career advancement for senior staff","Redeployment of its land to new crops"],
 a:0, fb:"Lean production aims to remove waste from production."},
{t:"word", id:"L41w1", q:"Creating new or significantly improved products or processes: ______", answers:["innovation","innovating"], fb:"Innovation."},
{t:"mcq", id:"L41q4", q:"Recall Lesson 40. Moving a factory's machinery from a declining product line to a growing one is redeployment of which resource?",
 opts:["Capital","Natural","Labour","Financial"],
 a:0, fb:"Machinery is capital."},
{t:"write", id:"L41x1", q:"Case: <i>SnapFit makes phone cases by hand. Its rate of productivity growth has been 0% for two years, while rivals have automated.</i> “Evaluate increased investment in technology as a strategy to respond to SnapFit's KPI.” (4 marks)",
 model:"SnapFit could invest in an automated production line to mould and package its cases. A strength is that machines produce cases faster and more consistently than handwork, so output per worker hour rises, lifting SnapFit's rate of productivity growth above 0% and helping it match automated rivals. A weakness is the large upfront cost of the equipment and of training staff to use it, which will reduce net profit in the short term. Overall, this is an effective strategy, because SnapFit's productivity has stalled for two years while competitors have already automated, so without it SnapFit is likely to keep losing ground.",
 checklist:["Describes the strategy in the case","A strength linked to the <b>KPI</b> (productivity growth)","A <b>different</b> weakness","A <b>judgement</b> backed by case evidence"]}
]},

/* ===================== LESSON 42 ===================== */
{ id:"L42", unit:"U4 AOS2", title:"Developing corporate culture", mins:15, dp:"U4.2.3",
  terms:["propose"],
  steps:[
{t:"teach", h:"Culture and change",
 body:`<p>Recall Lesson 8: <b>corporate culture</b> is the shared values, beliefs and behaviours of a business, and there is <b>official</b> culture (what is stated) and <b>real</b> culture (what actually happens).</p>
<p>A culture that welcomes new ideas makes change easier. A culture of “we've always done it this way” makes it harder (recall organisational inertia, Lesson 36).</p>
<p>Unit 4 asks for <b>strategies to develop</b> the culture a business wants.</p>`},
{t:"teach", h:"Strategies for developing culture",
 body:`<table class="mc"><tr><th>Strategy</th><th>Example</th></tr>
<tr><td><b>Leaders modelling the values</b></td><td>Managers visibly do what the values say, e.g. pick up litter if “we care for our space”</td></tr>
<tr><td><b>Clear values statements</b></td><td>State the desired values in the mission or values statement (official culture)</td></tr>
<tr><td><b>Recruitment and induction</b></td><td>Hire people who share the values; induct new staff into them from day one</td></tr>
<tr><td><b>Training</b></td><td>Train staff in the behaviours the culture needs, e.g. customer service</td></tr>
<tr><td><b>Rewards and recognition</b></td><td>Reward and celebrate behaviour that matches the values</td></tr>
<tr><td><b>Rituals, symbols, stories</b></td><td>Team events, awards nights, sharing stories of staff living the values</td></tr></table>
<p>The aim is to close any gap so the <b>real</b> culture matches the <b>official</b> culture.</p>`},
{t:"mcq", id:"L42q1", q:"A business says it values innovation, so it gives an award each quarter to the staff member with the best new idea. Which strategy is this?",
 opts:["Rewards and recognition","Recruitment and induction","Leaders modelling the values","Clear values statements"],
 a:0, fb:"Rewarding behaviour that matches the values is rewards and recognition."},
{t:"mcq", id:"L42q2", q:"A café's official culture says “we're a team”, but the owner sits in the office all day while staff struggle at peak times. Which strategy would most directly close this gap?",
 opts:["The owner works on the floor with staff when it's busy","Rewriting the values statement with more detailed wording","Hiring more staff who agree with the café's stated values","Painting the café's values on the wall of the staffroom"],
 a:0, fb:"The gap comes from the owner's own behaviour, so leaders modelling the values addresses it most directly."},
{t:"sort", id:"L42s1", q:"Which culture strategy?",
 buckets:["Leaders modelling","Recruitment and induction","Rewards and recognition","Training"],
 items:[["Asking interview questions about teamwork",1],
        ["The CEO taking public transport to show the green values",0],
        ["A bonus for teams that meet safety goals",2],
        ["A workshop on handling customer complaints",3],
        ["A first-day session on the company's values",1]]},
{t:"word", id:"L42w1", q:"Culture that is stated, e.g. in a values statement, is ______ culture.", answers:["official"], fb:"Official culture."},
{t:"mcq", id:"L42q3", q:"Recall Lesson 8. Which is evidence of the <b>real</b> culture?",
 opts:["Staff often share ideas in meetings unprompted","A slogan on the website promising innovative service","A values statement printed in the employee handbook","A new logo designed for the company's big rebrand"],
 a:0, fb:"Real culture is what people actually do."},
{t:"write", id:"L42x1", q:"Case: <i>Peak Gear wants a culture of customer service, but mystery shoppers report staff ignore customers.</i> “Propose one strategy Peak Gear could use to develop its corporate culture.” (3 marks)",
 model:"Peak Gear could use rewards and recognition, giving a monthly award and bonus to the staff member with the best customer feedback, and sharing their story at team meetings. This rewards the behaviour Peak Gear wants, so staff are encouraged to greet and help customers, moving the real culture closer to its official culture of customer service.",
 checklist:["<b>Proposes</b> a specific strategy and what it would involve","Links to the case (ignored customers)","Shows how it develops the <b>real</b> culture"]}
]},

/* ===================== LESSON 43 ===================== */
{ id:"L43", unit:"U4 AOS2", title:"Senge's Learning Organisation", mins:15, dp:"U4.2.4",
  terms:["explain (apply a principle)"],
  steps:[
{t:"teach", h:"The big idea",
 body:`<p>A <b>learning organisation</b> (Senge) is a business where people <b>continually learn</b> and improve, individually and together, so the business can <b>adapt to change</b>.</p>
<p>The study design asks for an overview of the principles and the need to create a <b>positive culture for change</b>. A learning organisation sees change as normal, not a threat.</p>${DIAGRAM_SENGE}`},
{t:"teach", h:"The five principles",
 body:`<p><b>Systems thinking:</b> seeing the business as a whole, where each part affects the others. Senge calls it the principle that links the other four.</p>
<p><b>Personal mastery:</b> each individual's commitment to keep learning and improving their own skills.</p>
<p><b>Mental models:</b> the assumptions people hold about how things work. A learning organisation encourages people to <b>question</b> them.</p>
<p><b>Building a shared vision:</b> a picture of the future that everyone helps shape and commits to, rather than one imposed from the top.</p>
<p><b>Team learning:</b> groups learning together through open discussion, so the team knows more than its members do alone.</p>`},
{t:"mcq", id:"L43q1", q:"Staff at a hospital are encouraged to challenge the belief that “paperwork must always be done on paper.” Which principle is this?",
 opts:["Mental models","Personal mastery","Shared vision","Team learning"],
 a:0, fb:"Questioning long-held assumptions is about mental models."},
{t:"mcq", id:"L43q2", q:"A manager shows staff how a delay in the warehouse causes late deliveries, angry customers and lost sales. Which principle is she building?",
 opts:["Systems thinking","Personal mastery","Mental models","Shared vision"],
 a:0, fb:"Seeing how parts of the business affect one another is systems thinking."},
{t:"sort", id:"L43s1", q:"Which of Senge's principles?",
 buckets:["Systems thinking","Personal mastery","Mental models","Shared vision","Team learning"],
 items:[["Funding each staff member's own professional development goals",1],
        ["Running workshops where all staff help write the five-year vision",3],
        ["Project teams reviewing together what went well and what didn't",4],
        ["Questioning the assumption that customers only want low prices",2],
        ["Mapping how one department's decision affects every other",0]]},
{t:"teach", h:"Why it helps change",
 body:`<p>In a learning organisation, staff are used to learning new things, questioning old ways and sharing ideas. So when change comes, there is <b>less resistance</b> and less organisational inertia.</p>
<p class="goodex">“By building a shared vision with staff, Rivergum Bank gives employees ownership of the change, so they are more committed to the new digital services and less likely to resist.”</p>`},
{t:"word", id:"L43w1", q:"The principle that links the others by seeing the whole business: ______ thinking", answers:["systems","system"], fb:"Systems thinking."},
{t:"mcq", id:"L43q3", q:"Recall Lesson 36. A learning organisation most directly reduces which restraining force?",
 opts:["Organisational inertia","Legislation","Financial considerations","Time"],
 a:0, fb:"A culture of continual learning weakens the tendency to keep doing things the old way."},
{t:"write", id:"L43x1", q:"“Explain how <b>one</b> principle of Senge's Learning Organisation could help a business create a positive culture for change.” (3 marks)",
 model:"One principle is team learning, where groups learn together through open discussion. A business could set up cross-department teams to share ideas and review what is and isn't working during a change. Because staff are used to learning and solving problems together, they are more open to new ways of working and less likely to resist, creating a positive culture for change.",
 checklist:["Names and explains <b>one</b> principle","Gives a practical <b>action</b>","Links to a <b>positive culture for change</b>"]}
]},

/* ===================== LESSON 44 ===================== */
{ id:"L44", unit:"U4 AOS2", title:"Overcoming employee resistance", mins:15, dp:"U4.2.5–6",
  terms:["compare"],
  steps:[
{t:"teach", h:"Low-risk and high-risk strategies",
 body:`<p>The study design names six strategies to overcome employee resistance, split by <b>risk</b>:</p>${DIAGRAM_RISK}`},
{t:"teach", h:"Low-risk strategies",
 body:`<p><b>Communication:</b> explaining clearly what is changing, why, and how it affects staff, and listening to their concerns.</p>
<p><b>Empowerment:</b> giving staff authority and involvement in decisions about how the change is carried out.</p>
<p><b>Support:</b> helping staff cope, e.g. training for new skills, counselling, extra time to adjust.</p>
<p><b>Incentives:</b> offering rewards for accepting the change, e.g. a bonus, extra leave, or a promotion linked to the new system.</p>
<p>They are low risk because they <b>build trust</b>, and if they don't fully work, they rarely make things worse.</p>`},
{t:"teach", h:"High-risk strategies",
 body:`<p><b>Manipulation:</b> influencing staff through <b>dishonest or selective</b> information, e.g. exaggerating how bad things are, or hiding the downsides.</p>
<p><b>Threat:</b> warning staff of <b>negative consequences</b> if they don't accept the change, e.g. loss of shifts, demotion or dismissal.</p>
<p>They are high risk because they <b>damage trust</b>. If staff discover the manipulation or resent the threat, resistance can grow, morale and motivation fall, and turnover may rise. They may be used when change is urgent and other methods have failed.</p>`},
{t:"mcq", id:"L44q1", q:"A manager tells staff they'll lose their weekend shifts unless they accept the new roster by Friday. This is:",
 opts:["Threat","Manipulation","Empowerment","Incentives"],
 a:0, fb:"Warning of negative consequences is threat."},
{t:"mcq", id:"L44q2", q:"A manager tells staff the business will close unless they accept new technology, knowing this isn't true. This is:",
 opts:["Manipulation","Communication","Threat","Support"],
 a:0, fb:"Using false information to influence staff is manipulation."},
{t:"sort", id:"L44s1", q:"Which strategy?",
 buckets:["Communication","Empowerment","Support","Incentives","Manipulation","Threat"],
 items:[["Letting staff design how the new system rolls out in their team",1],
        ["Paid training sessions on the new software",2],
        ["Hiding the fact that some roles will be cut",4],
        ["A $500 bonus for staff who complete the changeover",3],
        ["Town-hall meetings explaining the reasons for change",0],
        ["Warning that staff who resist won't be promoted",5]]},
{t:"teach", h:"Comparing strategies",
 body:`<p>Recall Lesson 13: <b>compare</b> needs similarities <b>and</b> differences, each signposted.</p>
<p class="goodex"><b>A similarity:</b> both incentives and threat use consequences to change staff behaviour. <b>A difference:</b> incentives offer a <b>reward</b> for accepting change, so they build goodwill and are low risk, whereas threat warns of a <b>penalty</b>, which damages trust and is high risk.</p>`},
{t:"mcq", id:"L44q3", q:"Which is a genuine <b>difference</b> between empowerment and threat?",
 opts:["Empowerment involves staff, whereas threat forces change on them",
       "Both empowerment and threat are strategies to overcome staff resistance",
       "Threat warns staff of negative consequences if they resist the change",
       "Empowerment gives staff the authority to make decisions about change"],
 a:0, fb:"Only the first refers to both. One is a similarity; two describe only one strategy."},
{t:"word", id:"L44w1", q:"Giving staff authority and involvement in how a change is carried out: ______", answers:["empowerment","empowering"], fb:"Empowerment."},
{t:"mcq", id:"L44q4", q:"Recall Lesson 15. Threat as a resistance strategy is most similar to which motivation strategy?",
 opts:["Sanction strategies","Support strategies","Career advancement","Investment in training"],
 a:0, fb:"Both rely on negative consequences."},
{t:"write", id:"L44x1", q:"“Compare communication and manipulation as strategies to overcome employee resistance to change.” (4 marks)",
 model:"A similarity is that both communication and manipulation involve giving staff information about the change in order to reduce their resistance. A difference is that communication gives staff honest, complete information about what is changing and why, whereas manipulation uses dishonest or selective information. Another difference is that communication is low risk because it builds trust, whereas manipulation is high risk because, if staff discover it, trust is damaged and resistance may increase.",
 checklist:["A <b>similarity</b>, signposted","At least one <b>difference</b> referring to both (<i>whereas</i>)","Refers to <b>risk</b> (low vs high)"]}
]},

/* ===================== LESSON 45 ===================== */
{ id:"L45", unit:"U4 AOS2", title:"Lewin's Three-step Change Model", mins:15, dp:"U4.2.7",
  terms:["apply to a case"],
  steps:[
{t:"teach", h:"Three steps",
 body:`<p><b>Lewin's Three-step Change Model</b> describes how to carry out change so it lasts.</p>${DIAGRAM_LEWIN3}`},
{t:"teach", h:"The steps in detail",
 body:`<p><b>Unfreeze:</b> prepare the business for change by showing why the current way can't continue, e.g. sharing KPI data, explaining the reasons, and reducing resistance with low-risk strategies.</p>
<p><b>Change (movement):</b> carry out the change: introduce the new system, structure or process, with training and support while staff adjust.</p>
<p><b>Refreeze:</b> <b>embed</b> the new way so it becomes the normal way of working: update policies and procedures, reward the new behaviour, and make sure staff don't slip back to old habits.</p>
<p class="non"><b>Examiner warning (2024):</b> students confused refreeze with <b>evaluating</b> the change. Refreeze is about making the change stick, not judging whether it worked.</p>`},
{t:"teach", h:"Two Lewin models: don't mix them up",
 body:`<table class="mc"><tr><th></th><th>Force Field Analysis</th><th>Three-step Change Model</th></tr>
<tr><td>Unit 4</td><td>AOS 1 (Lesson 37)</td><td>AOS 2 (this lesson)</td></tr>
<tr><td>When</td><td><b>Before</b> the change begins</td><td><b>Through</b> the change: before, during and after</td></tr>
<tr><td>Purpose</td><td>Decide whether conditions suit the change</td><td>Carry out the change so it lasts</td></tr>
<tr><td>Key terms</td><td>Weighting, ranking, implementing and evaluating a response</td><td>Unfreeze, change, refreeze</td></tr></table>`},
{t:"mcq", id:"L45q1", q:"A manager shares six months of falling sales data with staff to show why the old ordering system can't continue. Which step is this?",
 opts:["Unfreeze","Change","Refreeze","Weighting"],
 a:0, fb:"Showing why the current way must go prepares staff for change: unfreeze."},
{t:"mcq", id:"L45q2", q:"Three months after a new system went live, the manager rewrites the procedures manual and links bonuses to using the system. Which step is this?",
 opts:["Refreeze","Unfreeze","Change","Ranking"],
 a:0, fb:"Embedding the new way so it becomes normal is refreeze."},
{t:"mcq", id:"L45q3", q:"Which best describes <b>refreeze</b>?",
 opts:["Embedding the change so it becomes the normal way of working","Checking whether the change achieved the objectives it set out to","Preparing staff for the change by explaining why it is needed","Scoring the forces for and against the change before it starts"],
 a:0, fb:"Refreeze embeds. Evaluating success is not refreeze; explaining the need is unfreeze; scoring forces is Force Field Analysis."},
{t:"sort", id:"L45s1", q:"Unfreeze, change or refreeze?",
 buckets:["Unfreeze","Change","Refreeze"],
 items:[["Explaining the reasons for the restructure at a staff meeting",0],
        ["The new self-checkouts go live in every store",1],
        ["Removing the old forms so staff can't revert to them",2],
        ["Training staff while the new software is introduced",1],
        ["Updating the employee handbook to include the new process",2]]},
{t:"word", id:"L45w1", q:"The first step of Lewin's model: ______", answers:["unfreeze","unfreezing"], fb:"Unfreeze."},
{t:"mcq", id:"L45q4", q:"Recall Lesson 44. Which low-risk strategy fits best in the <b>unfreeze</b> step?",
 opts:["Communication about why the change is needed","Threatening staff who don't accept the change","Rewriting the policy manual after the change","Removing the old equipment after the change"],
 a:0, fb:"Explaining the reasons prepares staff for change: unfreeze. Rewriting policies and removing old equipment are refreeze."},
{t:"write", id:"L45x1", q:"Case: <i>GreenGrocer Co. is moving all orders from phone to an online system.</i> “Explain how GreenGrocer could apply <b>two</b> steps of Lewin's Three-step Change Model.” (4 marks)",
 model:"In the unfreeze step, GreenGrocer's managers could show staff data on lost phone orders and customer complaints about wait times, explaining why the phone system can't continue, so staff are ready to accept the change. In the refreeze step, after the online system is running, GreenGrocer could update its procedures manual, switch off the old phone order line and recognise staff who help customers use the website, so the online system becomes the normal way of working and staff don't slip back to taking phone orders.",
 checklist:["Two steps, correctly named","Each applied to <b>GreenGrocer</b>","Refreeze shown as <b>embedding</b>, not evaluating"]}
]},

/* ===================== LESSON 46 ===================== */
{ id:"L46", unit:"U4 AOS2", title:"Effects of change on stakeholders, and CSR", mins:15, dp:"U4.2.8–9",
  terms:["discuss (effects)"],
  steps:[
{t:"teach", h:"Change affects every stakeholder",
 body:`<p>Recall Lesson 3's six stakeholder groups. Change can affect each of them <b>positively or negatively</b>.</p>
<table class="mc"><tr><th>Stakeholder</th><th>Possible positive effects</th><th>Possible negative effects</th></tr>
<tr><td>Owners</td><td>Higher profit and returns over time</td><td>Cost of change; risk it fails</td></tr>
<tr><td>Managers</td><td>New skills, career opportunities</td><td>Pressure and workload; may lose position</td></tr>
<tr><td>Employees</td><td>New skills; better conditions</td><td>Job loss, retraining stress, changed roles</td></tr>
<tr><td>Customers</td><td>Better products, service or prices</td><td>Disruption during change; loss of a service they liked</td></tr>
<tr><td>Suppliers</td><td>Bigger or new orders</td><td>Lost contracts, e.g. if inputs are sourced overseas</td></tr>
<tr><td>General community</td><td>New local jobs; less pollution</td><td>Local job losses; closure of a local site</td></tr></table>`},
{t:"mcq", id:"L46q1", q:"A manufacturer moves production overseas. Which stakeholder group is most likely to suffer from local job losses even though they don't work there or buy from it?",
 opts:["The general community","Its local customers","Its owners and shareholders","Its overseas suppliers"],
 a:0, fb:"The general community is affected by the business without working for it or buying from it."},
{t:"mcq", id:"L46q2", q:"A supermarket switches to sourcing its milk from one large overseas dairy. Which stakeholder group is most directly harmed?",
 opts:["Its existing local dairy suppliers","Its shareholders, through lower costs","Its customers, through lower prices","Its managers, through new skills"],
 a:0, fb:"The local suppliers lose their contracts. The other options are benefits, not harms."},
{t:"sort", id:"L46s1", q:"Positive or negative effect of the change on the stakeholder?",
 buckets:["Positive","Negative"],
 items:[["Employees gain skills from training on new technology",0],
        ["Customers face long waits while the new system beds in",1],
        ["Owners see net profit rise after costs fall",0],
        ["A town loses 200 jobs when a factory closes",1],
        ["A supplier wins a bigger contract as the business expands",0]]},
{t:"teach", h:"CSR when implementing change",
 body:`<p>Recall Lesson 30: <b>CSR</b> means going <b>beyond legal obligations</b> to act in the interests of society and the environment.</p>
<p>When implementing change, CSR considerations include:</p>
<ul><li><b>Employees:</b> consulting early, redeploying or retraining before making staff redundant, offering transition support beyond legal entitlements (Lesson 19)</li>
<li><b>Community:</b> considering effects on local jobs and the town; supporting the community through a closure</li>
<li><b>Environment:</b> choosing change options that reduce waste and emissions</li>
<li><b>Suppliers and customers:</b> giving fair notice of changes; being honest about them</li></ul>`},
{t:"mcq", id:"L46q3", q:"Which is a CSR consideration when implementing change, rather than a legal requirement?",
 opts:["Offering free retraining to staff whose roles are cut","Paying redundant staff their accrued annual leave","Following all workplace safety laws during the refit","Meeting minimum notice periods set out in the NES"],
 a:0, fb:"The others are legal obligations. CSR goes beyond them."},
{t:"teach", h:"Discussing effects",
 body:`<p>For a <i>discuss</i> question on the effect of change on a stakeholder: give a <b>positive</b> and a <b>negative</b> effect, each linked to the case, without double dipping (Lesson 5).</p>
<p class="non">“Employees may lose their jobs. A positive effect is that employees may keep their jobs.” (double dip)</p>
<p class="goodex">“A positive effect is that employees gain skills in operating the new robots. A negative effect is that some employees may be made redundant as robots take over packing tasks.”</p>`},
{t:"word", id:"L46w1", q:"Going beyond legal obligations to act in the interests of society is corporate social ______.", answers:["responsibility"], fb:"Corporate social responsibility."},
{t:"write", id:"L46x1", q:"Case: <i>Hartley Foods is automating its packing line, which will replace 40 packing jobs.</i> “Discuss the effect of this change on Hartley Foods' employees.” (4 marks)",
 model:"A positive effect is that some employees will be trained to operate and maintain the new automated line, gaining new skills that make them more valuable and may lead to career advancement. Another positive effect is that the automated line removes repetitive manual packing, reducing the risk of strain injuries. However, a negative effect is that up to 40 packing employees may be made redundant, losing their income and job security. Another negative effect is that remaining employees may feel anxious about job security, lowering their morale and motivation during the change.",
 checklist:["At least one <b>positive</b> and one <b>negative</b> effect","Each linked to <b>Hartley Foods</b> (packing jobs, automation)","No double dipping"]}
]},

/* ===================== LESSON 47 ===================== */
{ id:"L47", unit:"U4 AOS2", title:"Reviewing KPIs after transformation", mins:15, dp:"U4.2.10",
  terms:["evaluate (using KPI evidence)"],
  steps:[
{t:"teach", h:"Closing the loop",
 body:`<p>Unit 4 began with KPIs showing the <b>need</b> for change (Lessons 33–34). It ends with KPIs showing whether the change <b>worked</b>.</p>
<p>The study design asks you to know the <b>importance of reviewing KPIs to evaluate the effectiveness of business transformation</b>. Reviewing KPIs:</p>
<ul><li>shows whether the change has <b>achieved its objectives</b> (effectiveness)</li>
<li>gives <b>objective evidence</b>, not just opinion</li>
<li>identifies whether <b>further change</b> is needed</li>
<li>shows stakeholders, such as owners, that the change was worth it</li></ul>`},
{t:"teach", h:"Before and after",
 body:`<p>To evaluate a change, compare the <b>same KPI</b> before and after.</p>
<table class="mc"><tr><th>Change</th><th>KPI: before → after</th><th>Verdict</th></tr>
<tr><td>Safety training</td><td>Workplace accidents: 14 → 3 a year</td><td>Effective</td></tr>
<tr><td>Online ordering</td><td>Website hits: 2000 → 2100 a month</td><td>Little effect so far</td></tr>
<tr><td>Bonus scheme</td><td>Staff turnover: 20% → 28%</td><td>Not effective</td></tr></table>
<p class="contrast"><b>Not refreeze.</b> Reviewing KPIs <i>evaluates</i> the change. Refreeze <i>embeds</i> it (Lesson 45).</p>`},
{t:"mcq", id:"L47q1", q:"A café introduced lean ordering to cut food waste. Which KPI would best show whether the change was effective?",
 opts:["Level of wastage","Number of website hits","Rates of staff absenteeism","Number of workplace accidents"],
 a:0, fb:"Choose the KPI that matches the change's objective."},
{t:"mcq", id:"L47q2", q:"After a new customer-service training program, customer complaints rose from 40 to 55 a month. What does the KPI suggest?",
 opts:["The change hasn't yet been effective; further action may be needed","The change was effective, because complaints are now being recorded","The training should be refrozen immediately so it becomes permanent","The KPI is irrelevant to customer service, so it should be ignored"],
 a:0, fb:"Complaints rose, an unfavourable trend, so the change hasn't achieved its objective yet."},
{t:"sort", id:"L47s1", q:"Did the change work? (judge from the KPI)",
 buckets:["Effective","Not effective"],
 items:[["New robots: productivity growth up from 1% to 6%",0],
        ["Wellbeing program: absenteeism up from 4% to 7%",1],
        ["Quality control: complaints down from 90 to 25",0],
        ["Price cuts: market share down from 15% to 13%",1]]},
{t:"teach", h:"Why the importance matters",
 body:`<p>A question may ask why it's <b>important</b> to review KPIs. A strong answer explains a consequence of <b>not</b> reviewing them too.</p>
<p class="goodex">“Reviewing staff turnover after the new bonus scheme shows whether the scheme is reducing resignations. Without the review, Brightside might keep paying for a scheme that isn't working, wasting money while staff continue to leave.”</p>`},
{t:"word", id:"L47w1", q:"Reviewing KPIs after a change evaluates its ______ (achievement of objectives).", answers:["effectiveness"], fb:"Effectiveness."},
{t:"mcq", id:"L47q3", q:"Recall Lesson 34. Two KPIs both improved after a change. Why should you be careful before claiming the change caused both?",
 opts:["Moving together is correlation; explain how the change caused each","KPIs can never be used to measure the success of any business change","A change can only ever affect one KPI at a time in a business","Improvements in KPIs are always caused by outside forces"],
 a:0, fb:"Recall correlation vs cause: explain the causal link."},
{t:"write", id:"L47x1", q:"Case: <i>Riverstone Plastics introduced zero defects 12 months ago. Customer complaints fell from 120 to 30 a month, but net profit is unchanged.</i> “Evaluate the effectiveness of the change, using KPIs.” (4 marks)",
 model:"Reviewing KPIs shows the change has been partly effective. The number of customer complaints fell from 120 to 30 a month, a favourable trend showing that building quality into every step has reduced faulty products reaching customers. However, net profit is unchanged, which may be because the cost of introducing zero defects, such as training and new checks, has offset the savings from less rework so far. Overall, the change is effective in improving quality, but Riverstone should keep reviewing net profit over the next year to confirm the change pays off financially.",
 checklist:["Uses <b>KPI data</b> from the case","Notes favourable and unfavourable results","A <b>judgement</b> on effectiveness, backed by the data"]}
]}

];

/* =====================================================================
   v1.1.0 ADDITIONS (Lab Learning Architecture v0.7)
   CHECKPOINT · GLOSSARY (vocabulary practice) · CURIOUS NOTES · "YOU CAN NOW"
   Existing lesson and question IDs are unchanged, so student progress carries over.
   ===================================================================== */
var TABLE_TERMS = `<table class="mc"><tr><th>Family</th><th>Command term</th><th>What it asks for</th></tr>
<tr><td rowspan="4"><b>Say what it is</b></td><td>Identify</td><td>Name it</td></tr>
<tr><td>Outline</td><td>Brief overview of the main points</td></tr>
<tr><td>Describe</td><td>Its features or characteristics</td></tr>
<tr><td>Define</td><td>Precise meaning, without using the word itself</td></tr>
<tr><td rowspan="2"><b>Say how or why</b></td><td>Explain</td><td>How or why, with the link (because… so…)</td></tr>
<tr><td>Analyse</td><td>The parts and how they relate: cause and effect</td></tr>
<tr><td rowspan="2"><b>Set two things side by side</b></td><td>Distinguish</td><td>Differences only, each referring to both</td></tr>
<tr><td>Compare</td><td>Similarities <i>and</i> differences</td></tr>
<tr><td rowspan="2"><b>Weigh it up</b></td><td>Discuss</td><td>Strengths and weaknesses; no judgement needed</td></tr>
<tr><td>Evaluate</td><td>Strengths and weaknesses, then a judgement backed by evidence</td></tr>
<tr><td rowspan="2"><b>Recommend</b></td><td>Propose</td><td>Put forward a strategy and what it would involve</td></tr>
<tr><td>Justify</td><td>Reasons it is a good choice, using evidence</td></tr></table>`;

var CHECKPOINT_1 = { id:"CP1", cp:{overall:0.85, group:0.75}, unit:"U3 AOS2", title:"Command terms", mins:15, dp:"command terms",
  terms:["all twelve so far"],
  steps:[
{t:"teach", h:"Why a checkpoint now",
 body:`<p>You have now met twelve command terms. Students lose more marks by answering the wrong command term than by not knowing the content. Examiners say this in almost every report.</p>
<p>Learned as twelve separate rules, they blur together. Seen as <b>five families</b>, they are manageable. This checkpoint shows the families, gives you a rule of thumb for each confusable pair, then checks you can tell them apart in questions you haven't seen.</p>`},
{t:"teach", h:"Five families", body:TABLE_TERMS},
{t:"mcq", id:"CP1q1", g:"what", q:"Which command term asks you only to <b>name</b> something?",
 opts:["Identify","Outline","Describe","Define"], a:0,
 fb:"Identify = name it. Outline gives a brief overview, describe gives features, define gives the precise meaning."},
{t:"teach", h:"Rule of thumb: how far to go",
 body:`<p class="contrast"><b>Identify → outline → describe</b>: each one goes a step further. Name it; then the main points briefly; then its features.</p>
<p class="contrast"><b>Describe → explain → analyse</b>: describe says <i>what</i> it is like; explain says <i>how or why</i> (with a link); analyse shows <i>how the parts relate</i> (cause and effect between them).</p>
<p>Use the marks as a guide to length: a 2-mark outline is about two sentences.</p>`},
{t:"mcq", id:"CP1q2", g:"how", q:"“Explain” differs from “describe” because explain needs:",
 opts:["the link: how or why one thing leads to another","a list of the features or characteristics it has","a final judgement backed by evidence from the case","at least one similarity and at least one difference"], a:0,
 fb:"Describe gives features. Explain adds the <b>because… so…</b> link. A judgement belongs to evaluate; similarities and differences to compare."},
{t:"teach", h:"Rule of thumb: two things side by side",
 body:`<p class="contrast"><b>Distinguish</b> = differences only. <b>Compare</b> = similarities <i>and</i> differences.</p>
<p>For both: every difference must mention <b>both</b> things. Use <i>whereas</i>.</p>
<p class="non">“Mediation uses a neutral third party.” (one side only: not a difference)</p>
<p class="goodex">“In mediation the parties make the decision, whereas in arbitration the third party does.”</p>`},
{t:"teach", h:"Rule of thumb: weighing up and recommending",
 body:`<p class="contrast"><b>Discuss</b> = strengths and weaknesses. <b>Evaluate</b> = the same, <i>plus</i> a judgement backed by case evidence.</p>
<p class="contrast"><b>Justify</b> = reasons it is a good choice (benefits only). It is <i>not</i> strengths and weaknesses.</p>
<p class="contrast"><b>Propose</b> = put a strategy forward <i>and</i> say what it would involve. Naming it isn't enough.</p>`},
{t:"mcq", id:"CP1q3", g:"weigh", q:"A student answers an <i>evaluate</i> question with two strengths and two weaknesses, and stops. What is missing?",
 opts:["A judgement about its value, backed by case evidence","A definition of the strategy at the start of the answer","At least one similarity with another strategy as well","A description of what the strategy would involve doing"], a:0,
 fb:"Evaluate = discuss + a judgement. Without the judgement it can't get full marks."},
{t:"teach", h:"Now on your own",
 body:`<p>Twenty questions, spread evenly across the five families. You need <b>85%</b> right first time, and no family below 75%. A good total can't hide a weak family.</p>`},
/* --- the check: four per family --- */
{t:"mcq", id:"CP1q4", g:"what", q:"“Outline the role of a union.” (2 marks). Which response best fits?",
 opts:["A union represents employees, e.g. negotiating their pay and conditions and representing them in disputes.","A union.","Unions represent employees, whereas employer associations represent employers in the workplace.","Unions are important because without them employees would have much less bargaining power."], a:0,
 fb:"Outline = a brief overview of the main points. One option just names it (identify); one is a difference (distinguish); one argues importance."},
{t:"mcq", id:"CP1q5", g:"what", q:"Which is the best <b>definition</b> of market share?",
 opts:["A business's sales as a percentage of total sales in its market","When a business has a share of the market it competes in","The total sales a business makes over the course of a year","The number of customers a business has in its own market"], a:0,
 fb:"Define = precise meaning without using the word. One is circular; the others measure something else."},
{t:"sort", id:"CP1s1", g:"what", q:"Which command term does each response best fit?",
 buckets:["Identify","Describe","Define"],
 items:[["“Sole trader.”",0],["“One owner, who keeps the profit, makes the decisions and has unlimited liability.”",1],["“Efficiency is how well a business uses its resources to produce output with minimal waste.”",2],["“Consultative.”",0]]},
{t:"mcq", id:"CP1q6", g:"what", q:"“Describe the autocratic management style.” Which response best fits?",
 opts:["The manager decides alone, communication is one-way, and staff are told what to do.","Autocratic is one of the five management styles in the study design, with persuasive.","The autocratic style is a good choice in a crisis because decisions are made quickly.","An autocratic manager is a manager who manages in an autocratic way at all times."], a:0,
 fb:"Describe = features. The others classify, argue a strength, or go round in a circle."},
{t:"mcq", id:"CP1q7", g:"how", q:"“Explain how training could improve efficiency.” Which response best fits?",
 opts:["Trained staff make fewer errors, so less material is wasted for the same output.","Training is where employees learn new skills, either on or off the job.","Training improves efficiency, which is a very important business objective.","Training and efficiency are both important parts of running a business."], a:0,
 fb:"Only the first gives the link: training → fewer errors → less waste → efficiency."},
{t:"mcq", id:"CP1q8", g:"how", q:"“Analyse the relationship between the participative style and interpersonal skills.” Which is analysis?",
 opts:["Because staff share decisions, the manager relies on interpersonal skills to handle disagreement.","The participative style has the advantage of high morale but is slow to reach a decision.","Interpersonal skill is the ability to relate to others; participative means shared decisions.","Participative is a management style, and interpersonal is one of the management skills."], a:0,
 fb:"Analyse = how the parts relate. Two definitions side by side, or strengths and weaknesses, are not analysis."},
{t:"sort", id:"CP1s2", g:"how", q:"Describe, explain or analyse?",
 buckets:["Describe","Explain","Analyse"],
 items:[["“The FWC sets awards, approves agreements and resolves disputes.”",0],["“Turnover fell, so recruitment costs fell, which lifted profit.”",1],["“Because laissez-faire hands over decisions, the manager depends on delegation.”",2]]},
{t:"mcq", id:"CP1q9", g:"how", q:"Which word most often turns a description into an explanation?",
 opts:["because","whereas","overall","however"], a:0,
 fb:"<i>Because</i> (or <i>so</i>, <i>which means</i>) adds the causal link. <i>Whereas</i> signals a difference; <i>overall</i> a judgement; <i>however</i> a contrast."},
{t:"mcq", id:"CP1q10", g:"side", q:"“Distinguish between redundancy and dismissal.” Which response best fits?",
 opts:["In redundancy the job is no longer needed, whereas in dismissal the employee's conduct or performance is the reason.","Both redundancy and dismissal are types of termination that are decided on by the business rather than the employee.","Redundancy happens when the business no longer needs the job to be done by anyone, e.g. after new technology.","Dismissal happens when an employee is let go because of misconduct or poor performance, after warnings."], a:0,
 fb:"Distinguish = differences, each referring to both. One gives a similarity; two describe only one side."},
{t:"mcq", id:"CP1q11", g:"side", q:"A <i>compare</i> answer gives two clear differences and nothing else. What is missing?",
 opts:["A similarity","A judgement","A definition","A case example"], a:0,
 fb:"Compare = similarities and differences."},
{t:"sort", id:"CP1s3", g:"side", q:"Which command term is each question asking for?",
 buckets:["Distinguish","Compare"],
 items:[["Show only how two things differ",0],["Show how two things are alike and how they differ",1],["“A similarity is… A difference is…”",1],["“X is…, whereas Y is…” and nothing in common",0]]},
{t:"mcq", id:"CP1q12", g:"side", q:"Which sentence is a genuine difference between official and real culture?",
 opts:["Official culture is what management states, whereas real culture is what staff actually do.","Official culture is found in the mission statement, the logo and the dress code.","Real culture is shown in how employees behave towards customers each day.","Both are parts of corporate culture and both affect whether objectives are met."], a:0,
 fb:"Only the first refers to both sides in one difference."},
{t:"mcq", id:"CP1q13", g:"weigh", q:"Which answer is a <i>discuss</i>, not an <i>evaluate</i>?",
 opts:["One advantage and a different disadvantage, with no final verdict","One advantage, one disadvantage, then a verdict using case evidence","Three benefits that show why the strategy is a good choice","A strategy, what it would involve, and the reasons it would work"], a:0,
 fb:"Discuss = both sides, no judgement required. The second is evaluate; the third is justify; the fourth is propose and justify."},
{t:"mcq", id:"CP1q14", g:"weigh", q:"Which judgement would earn the mark in an <i>evaluate</i> answer?",
 opts:["Overall it suits Kerr Kitchens, because the apprentices are new and kitchen work carries safety risks.","Overall the advantages outweigh the disadvantages, so the style is the most appropriate one.","Overall I believe this is a good management style because I like how it works.","Overall it has both strengths and weaknesses that the manager should think about."], a:0,
 fb:"The judgement must rest on evidence from the case. General, opinion-only and no-judgement endings don't earn it."},
{t:"sort", id:"CP1s4", g:"weigh", q:"Discuss, evaluate or justify?",
 buckets:["Discuss","Evaluate","Justify"],
 items:[["Strengths and weaknesses, no verdict",0],["Strengths and weaknesses, then a verdict backed by evidence",1],["Only the reasons why it is a good choice",2]]},
{t:"mcq", id:"CP1q15", g:"weigh", q:"A student discussing PRP writes: “It motivates in the short term, but it doesn't motivate in the long term.” What is the problem?",
 opts:["Double dipping: the weakness just reverses the strength","The answer needed a definition of PRP before the points","Discuss questions need a final judgement at the end","PRP is a motivation theory, not a strategy"], a:0,
 fb:"A genuinely different weakness might be unhealthy competition between staff."},
{t:"mcq", id:"CP1q16", g:"rec", q:"“Propose one strategy.” Which response is a proposal, not just a name?",
 opts:["Fund an off-site barista course for all new staff in their first month.","Training.","Training is spending on improving employees' skills.","Training has both advantages and disadvantages."], a:0,
 fb:"Propose = put a strategy forward and say what it would involve."},
{t:"mcq", id:"CP1q17", g:"rec", q:"Which sentence <b>justifies</b> a proposal for Harbour Hotel (staff left because they felt unsupported)?",
 opts:["It tackles the reason staff gave for leaving, so fewer should resign.","However, a support program would cost the hotel time and money.","A support strategy is help for work-related or personal issues.","Support strategies are one of the five motivation strategies."], a:0,
 fb:"Justify = reasons and benefits, using case evidence. A weakness, a definition or a classification is not justification."},
{t:"sort", id:"CP1s5", g:"rec", q:"Propose or justify?",
 buckets:["Propose","Justify"],
 items:[["“Introduce a mentor for every new apprentice.”",0],["“Because exit surveys show staff felt unsupported, this targets the cause.”",1],["“Run weekly team meetings to gather ideas before deciding.”",0],["“This should lower turnover, cutting recruitment costs.”",1]]},
{t:"mcq", id:"CP1q18", g:"rec", q:"What is the main mistake in a <i>justify</i> answer that lists a strategy's disadvantages?",
 opts:["Justify asks only for reasons it is a good choice","Justify asks for a definition of the strategy","Justify asks for a comparison with another strategy","Justify asks for a judgement about its value"], a:0,
 fb:"Strengths and weaknesses belong to discuss and evaluate. Justify argues for the choice."},
{t:"teach", h:"Checkpoint done",
 body:`<p>You can now tell twelve command terms apart and answer each one the way the examiners expect. That matters for every remaining lesson, and for every extended response in the exam.</p>`}
]};
var CP_GROUPS = {what:"Say what it is (identify, outline, describe, define)", how:"Say how or why (explain, analyse)", side:"Side by side (distinguish, compare)", weigh:"Weigh it up (discuss, evaluate)", rec:"Recommend (propose, justify)"};
(function(){var i=LESSONS.findIndex(function(L){return L.id==="L15";});LESSONS.splice(i+1,0,CHECKPOINT_1);})();

/* ---------- GLOSSARY for vocabulary practice (term, definition, taught in, confusable group) ---------- */
var GLOSSARY = [
["sole trader","A business owned by one person, who has unlimited liability","L1","type",["sole trader","sole-trader"]],
["partnership","A business owned by two or more people who share profits, decisions and debts","L1","type"],
["private limited company","A company (Pty Ltd) whose shares are not offered to the public","L1","type",["private limited company","pty ltd","private company"]],
["public listed company","A company whose shares are traded on a stock exchange","L1","type",["public listed company","publicly listed company","public company"]],
["social enterprise","A business that trades to achieve a social purpose and reinvests most of its profit in it","L1","type"],
["government business enterprise","A business owned by government that sells goods or services commercially","L1","type",["government business enterprise","gbe"]],
["unlimited liability","An owner's personal assets can be taken to pay the business's debts","L1","liab"],
["limited liability","An owner can lose only the money they put into the business","L1","liab"],
["profit","What is left when expenses are subtracted from revenue","L2","obj"],
["market share","A business's sales as a percentage of total sales in its market","L2","obj"],
["efficiency","How well a business uses its resources to produce output with minimal waste","L2","ee"],
["effectiveness","The extent to which a business achieves its objectives","L2","ee"],
["business objective","A goal a business sets out to achieve within a set time","L2","obj",["business objective","objective"]],
["stakeholder","An individual or group with an interest in, or affected by, a business","L3","stake"],
["general community","People affected by a business who are not buying from it","L3","stake",["general community","community"]],
["autocratic","Style: the manager decides alone and tells staff, with one-way communication","L4","style",["autocratic"]],
["persuasive","Style: the manager decides alone, then tries to convince staff it is right","L4","style",["persuasive"]],
["consultative","Style: the manager asks staff for input before deciding, but makes the final decision","L4","style",["consultative"]],
["participative","Style: the manager and employees make decisions together","L4","style",["participative"]],
["laissez-faire","Style: the manager sets broad goals and staff make the decisions","L4","style",["laissez-faire","laissez faire","laissezfaire"]],
["centralised","Decision-making kept with the manager","L4","dec",["centralised","centralized"]],
["decentralised","Decision-making shared with or passed to employees","L4","dec",["decentralised","decentralized"]],
["delegation","Giving an employee authority and responsibility for a task, while the manager stays accountable","L6","skill",["delegation","delegating"]],
["planning","Setting objectives and deciding the steps needed to achieve them","L6","skill"],
["decision-making","Identifying a goal or problem, weighing the alternatives and choosing the best one","L6","skill",["decision-making","decision making","decisionmaking"]],
["interpersonal skills","The ability to relate to others, build relationships and handle conflict","L6","skill",["interpersonal skills","interpersonal","interpersonal skill"]],
["leadership","The ability to influence, inspire and guide others towards objectives","L6","skill"],
["communication","The transfer of information between people so that it is understood","L6","skill"],
["corporate culture","The shared values, beliefs and behaviours of the people in a business","L8","cult",["corporate culture","culture"]],
["official culture","The culture management states the business has, e.g. in a values statement","L8","cult"],
["real culture","The culture shown in how people actually behave day to day","L8","cult"],
["human resource management","Managing the relationship between a business and its employees to achieve objectives","L9","hr",["human resource management","hrm","hr management"]],
["motivation","What drives a person to act and keep putting in effort","L10","mot"],
["self-actualisation","Maslow's highest need: reaching one's full potential","L10","maslow",["self-actualisation","self actualisation","self-actualization","self actualization"]],
["esteem needs","Maslow's needs for recognition, status and respect","L10","maslow",["esteem needs","esteem"]],
["clarity","Goal Setting principle: the goal is specific and measurable, with a deadline","L11","gs"],
["challenge","Goal Setting principle: the goal stretches staff but is achievable","L11","gs"],
["commitment","Goal Setting principle: staff accept the goal, often by helping set it","L11","gs"],
["task complexity","Goal Setting principle: complex goals get enough time, training or smaller steps","L11","gs"],
["drive to acquire","Four Drive Theory: the drive to gain things of value, including status","L12","drive"],
["drive to bond","Four Drive Theory: the drive to form relationships and belong","L12","drive"],
["drive to learn","Four Drive Theory: the drive to satisfy curiosity and master new things","L12","drive",["drive to learn","drive to comprehend"]],
["drive to defend","Four Drive Theory: the drive to protect what you have and seek fairness","L12","drive"],
["performance-related pay","A bonus, commission or pay rise for meeting pre-set targets","L14","strat",["performance-related pay","performance related pay","prp"]],
["career advancement","Giving employees the chance of promotion to a higher position","L14","strat"],
["investment in training","Spending on improving employees' skills and knowledge","L14","strat",["investment in training","training"]],
["support strategies","Help for work-related or personal issues affecting performance","L15","strat",["support strategies","support strategy","support"]],
["sanction strategies","Negative consequences when employees do not meet expected standards","L15","strat",["sanction strategies","sanction strategy","sanctions","sanction"]],
["on-the-job training","Training at the workplace while doing the job","L16","train",["on-the-job training","on the job training","on-the-job"]],
["off-the-job training","Training away from the employee's normal work","L16","train",["off-the-job training","off the job training","off-the-job"]],
["management by objectives","Manager and employee jointly agree goals, then review progress","L17","perf",["management by objectives","mbo"]],
["appraisal","A formal, periodic review of an employee's performance","L17","perf",["appraisal","appraisals","performance appraisal"]],
["self-evaluation","An employee assesses their own performance","L17","perf",["self-evaluation","self evaluation","self-assessment"]],
["employee observation","A manager watches an employee at work to assess performance","L17","perf",["employee observation","observation"]],
["resignation","An employee voluntarily ends their employment, usually for another job","L18","term"],
["retirement","An employee voluntarily leaves, usually to leave the workforce","L18","term"],
["redundancy","Employment ends because the job is no longer needed by anyone","L18","term"],
["dismissal","Employment ends because of the employee's conduct or performance","L18","term"],
["entitlement considerations","Payments and benefits an employee is legally owed when employment ends","L19","trans",["entitlement considerations","entitlements","entitlement"]],
["transition considerations","Support to help a departing employee move to their next stage","L19","trans",["transition considerations","transition","transition support"]],
["outplacement services","Career counselling and job-search help for departing staff","L19","trans",["outplacement services","outplacement"]],
["union","An organisation that represents employees","L20","part",["union","trade union","unions"]],
["employer association","An organisation that represents employers","L20","part",["employer association","employer associations"]],
["Fair Work Commission","Australia's independent workplace relations tribunal","L20","part",["fair work commission","fwc","the fair work commission"]],
["award","Sets minimum wages and conditions for an industry or occupation","L21","agree",["award","modern award","awards"]],
["enterprise agreement","Pay and conditions negotiated at one workplace and approved by the FWC","L21","agree",["enterprise agreement","agreement","enterprise agreements"]],
["grievance procedure","Steps for raising and resolving a complaint inside the business","L22","disp",["grievance procedure","grievance procedures"]],
["mediation","A neutral third party helps the parties reach their own agreement","L22","disp"],
["arbitration","An independent third party hears both sides and makes a binding decision","L22","disp"],
["operations management","Managing the process of turning inputs into outputs","L23","ops"],
["inputs","The resources used in production","L23","ipo",["inputs","input"]],
["processes","The actions that transform inputs","L23","ipo",["processes","process"]],
["outputs","The finished good or service","L23","ipo",["outputs","output"]],
["intangible","Cannot be touched: true of a service","L24","ops"],
["computer-aided design","Software used to design and test products on screen","L25","tech",["computer-aided design","computer aided design","cad"]],
["computer-aided manufacturing","Computers controlling the machines that make a product","L25","tech",["computer-aided manufacturing","computer aided manufacturing","cam"]],
["robotics","Programmable machines that carry out tasks, often repetitive or dangerous","L25","tech"],
["forecasting","Predicting future demand, so the business knows what inputs it needs","L26","mat"],
["master production schedule","A plan of what will be produced, how much, and when","L26","mat",["master production schedule","mps"]],
["materials requirement planning","Calculating which materials are needed, how many, and when to order","L26","mat",["materials requirement planning","mrp","material requirements planning"]],
["Just in Time","Materials arrive just as they are needed, so little stock is held","L26","mat",["just in time","jit","just-in-time"]],
["quality control","Inspecting outputs against standards and removing defects","L27","qual",["quality control","qc"]],
["quality assurance","Meeting set standards throughout production, often externally certified","L27","qual",["quality assurance","qa"]],
["Total Quality Management","Every employee responsible for quality at every stage, with continuous improvement","L27","qual",["total quality management","tqm"]],
["reduce","Waste strategy: use fewer resources in the first place","L28","waste",["reduce","reducing"]],
["reuse","Waste strategy: use a material again without reprocessing it","L28","waste",["reuse","reusing","re-use"]],
["recycle","Waste strategy: reprocess waste into new products or materials","L28","waste",["recycle","recycling"]],
["pull","Lean strategy: production is triggered by actual customer demand","L29","lean",["pull","pull production"]],
["one-piece flow","Lean strategy: products move through production one unit at a time","L29","lean",["one-piece flow","one piece flow"]],
["takt","Lean strategy: the pace of production set to match customer demand","L29","lean",["takt","takt time"]],
["zero defects","Lean strategy: building quality into every step so no faulty products are made","L29","lean",["zero defects","zero defect"]],
["corporate social responsibility","Going beyond legal obligations to act in the interests of society and the environment","L30","csr",["corporate social responsibility","csr"]],
["global sourcing","Buying inputs from overseas, then making the product locally","L31","glob",["global sourcing","global sourcing of inputs"]],
["overseas manufacture","The business does its own manufacturing in another country","L31","glob",["overseas manufacture","overseas manufacturing"]],
["global outsourcing","Paying a separate overseas business to do part of your operations","L31","glob",["global outsourcing","outsourcing"]],
["proactive","Changing in anticipation, before a pressure is felt","L32","approach"],
["reactive","Changing in response to a pressure that has already happened","L32","approach"],
["key performance indicator","A measure tracked over time to assess performance against objectives","L33","kpi",["key performance indicator","kpi","kpis"]],
["level of wastage","The amount of inputs and outputs discarded during production","L33","kpi",["level of wastage","wastage"]],
["staff turnover","The proportion of staff who leave and must be replaced in a period","L33","kpi",["staff turnover","level of staff turnover","turnover"]],
["absenteeism","The proportion of scheduled work time that staff are absent","L33","kpi",["absenteeism","rates of staff absenteeism","staff absenteeism"]],
["net profit","What is left from revenue once all expenses are paid","L33","kpi",["net profit","net profit figures"]],
["correlation","Two KPIs moving together, without showing that one causes the other","L34","kpi"],
["driving force","Any pressure that supports, encourages or starts change","L35","force",["driving force","driving forces"]],
["societal attitudes","Changing values and trends in society that shape what customers want","L35","force",["societal attitudes"]],
["restraining force","Any pressure that prevents, slows or resists change","L36","force",["restraining force","restraining forces"]],
["organisational inertia","A whole business's tendency to keep doing things the old way","L36","force",["organisational inertia","organizational inertia","inertia"]],
["Force Field Analysis","Weighing driving against restraining forces before deciding to change","L37","lewin",["force field analysis","lewin's force field analysis","ffa"]],
["weighting","Force Field Analysis: giving each force a score for its strength","L37","ffa"],
["ranking","Force Field Analysis: ordering the forces and comparing the two sides","L37","ffa"],
["lower cost","Porter: competing by producing at the lowest cost in the industry","L38","porter",["lower cost","cost leadership","low cost"]],
["differentiation","Porter: offering something unique that customers value","L38","porter"],
["redeployment of resources","Moving existing resources to where they are more useful","L40","resp",["redeployment of resources","redeployment"]],
["cost cutting","Reducing the business's expenses","L40","resp",["cost cutting","cost-cutting","cutting costs"]],
["innovation","Creating new or significantly improved products, services or processes","L41","resp"],
["learning organisation","A business where people continually learn and improve so it can adapt to change","L43","senge",["learning organisation","learning organization"]],
["systems thinking","Senge: seeing the business as a whole, where each part affects the others","L43","senge"],
["mental models","Senge: the assumptions people hold about how things work","L43","senge",["mental models","mental model"]],
["empowerment","Giving staff authority and involvement in how a change is carried out","L44","resist",["empowerment","empowering"]],
["manipulation","Influencing staff with dishonest or selective information","L44","resist"],
["threat","Warning staff of negative consequences if they don't accept change","L44","resist",["threat","threats"]],
["unfreeze","Lewin's first step: showing why the old way must go","L45","lewin3",["unfreeze","unfreezing"]],
["refreeze","Lewin's last step: embedding the change so it becomes normal","L45","lewin3",["refreeze","refreezing"]]
].map(function(r){return {term:r[0],def:r[1],lesson:r[2],g:r[3],acc:r[4]||[r[0]]};});

/* ---------- optional "Curious?" notes: never assessed, closed by default ---------- */
var CURIOUS = {
 "L1|Private limited vs public listed company":["What does “Pty” stand for?","<i>Pty</i> is short for <i>proprietary</i>, meaning privately owned. <i>Ltd</i> is short for <i>limited</i>, a reminder to anyone dealing with the company that its owners' liability is limited."],
 "L4|Participative and laissez-faire":["Why a French name?","<i>Laissez-faire</i> is French for “let (people) do”. It was first used in the 1700s about economies, meaning governments should leave businesses alone. Management borrowed it for a manager who leaves decisions to staff."],
 "L10|The five levels at work":["Did Maslow draw a pyramid?","Maslow set out his hierarchy in a 1943 paper, “A Theory of Human Motivation”. The famous pyramid drawing was popularised by later writers, not by Maslow himself."],
 "L26|Managing materials":["Where did Just in Time come from?","JIT was developed at Toyota in Japan as part of the Toyota Production System, in the decades after the Second World War. Western manufacturers widely copied it from the 1980s."],
 "L27|Three strategies":["What does ISO stand for?","The International Organization for Standardization chose “ISO” deliberately, from the Greek <i>isos</i>, “equal”, so that the short name is the same in every language rather than an English acronym."],
 "L29|One-piece flow, takt, zero defects":["Why “takt”?","<i>Takt</i> is German for a beat, or a bar in music: the steady rhythm that keeps everyone together. In production it is the rhythm that keeps output in step with demand."],
 "L37|The big idea":["Who was Lewin?","Kurt Lewin was a German-born psychologist who moved to the United States in the 1930s. His ideas about the forces acting on a group, and about unfreezing and refreezing, date from the 1940s."],
 "L38|Strategic management":["Only two strategies?","Michael Porter set out his generic strategies in <i>Competitive Strategy</i> (1980). He also described a <i>focus</i> strategy: aiming at a narrow segment of the market. The study design names only lower cost and differentiation, so those are the two to use in the exam."],
 "L43|The big idea":["Why “The Fifth Discipline”?","Peter Senge set out the learning organisation in his 1990 book <i>The Fifth Discipline</i>. The fifth discipline is systems thinking: the one that ties the other four together."]
};

/* ---------- "You can now…" after each lesson (credible, specific progress) ---------- */
var CAN_NOW = {
 L1:"tell the six types of business apart and answer identify, outline and describe questions.",
 L2:"name the seven objectives, calculate market share, and keep efficiency and effectiveness apart.",
 L3:"name the six stakeholder groups and explain a conflict between two of them.",
 L4:"identify any of the five management styles from evidence in a case.",
 L5:"judge which style suits a situation, and end an evaluate answer with an evidence-based judgement.",
 L6:"tell a management skill from a style, and describe a skill in a case.",
 L7:"analyse how a manager's style shapes the skills they rely on.",
 L8:"distinguish official from real culture, with every difference referring to both.",
 L9:"explain, link by link, how an HR strategy helps a named business objective.",
 L10:"apply Maslow's hierarchy to motivate staff at the right level.",
 L11:"apply Goal Setting Theory principles and link each to motivation.",
 L12:"apply the Four Drive Theory, knowing that one drive can't make up for another.",
 L13:"compare the three motivation theories with signposted similarities and differences.",
 L14:"discuss PRP, career advancement and training as motivation strategies, without double dipping.",
 L15:"propose and justify a motivation strategy using case evidence.",
 CP1:"tell twelve command terms apart and answer each the way examiners expect.",
 L16:"discuss on-the-job and off-the-job training, linked to a case.",
 L17:"explain how a performance management strategy serves both the business and the employee.",
 L18:"distinguish the four types of termination using technical language.",
 L19:"compare entitlement and transition considerations, without the sick-leave trap.",
 L20:"describe the role of each workplace participant, including the FWC.",
 L21:"explain an advantage and a disadvantage of awards and enterprise agreements.",
 L22:"describe grievance procedures, mediation and arbitration, and who decides in each.",
 L23:"sort inputs, processes and outputs, and link operations to objectives.",
 L24:"distinguish manufacturing from service operations.",
 L25:"explain technology strategies, with efficiency and effectiveness kept separate.",
 L26:"describe the four materials strategies and link them to inputs.",
 L27:"propose and justify a quality strategy linked to outputs and effectiveness.",
 L28:"explain how reduce, reuse and recycle cut waste.",
 L29:"explain the four lean strategies without circular definitions, and keep pull apart from JIT.",
 L30:"define CSR and outline a CSR consideration in operations.",
 L31:"distinguish the three global considerations and respond to a prompt statement.",
 L32:"analyse why a manager might take a proactive or a reactive approach.",
 L33:"define all ten KPIs precisely and judge whether a change is favourable.",
 L34:"interpret KPI data causally, not just as correlation.",
 L35:"explain how a driving force creates pressure for a specific change.",
 L36:"explain why and how a restraining force slows a change.",
 L37:"apply Force Field Analysis the way VCAA describes it: all before the change begins.",
 L38:"discuss Porter's two approaches, linked to a named KPI.",
 L39:"explain why leadership matters in managing change.",
 L40:"propose and justify a people or resource strategy in response to a KPI.",
 L41:"evaluate an operations or global strategy as a response to a KPI.",
 L42:"propose a strategy to close the gap between official and real culture.",
 L43:"explain how Senge's principles build a positive culture for change.",
 L44:"compare low-risk and high-risk strategies for overcoming resistance.",
 L45:"apply Lewin's three steps, knowing refreeze embeds rather than evaluates.",
 L46:"discuss the effects of change on stakeholders and the CSR considerations.",
 L47:"evaluate a change using before-and-after KPI evidence."
};

if (typeof module !== "undefined") module.exports = { LESSONS, CONTENT_VERSION, GLOSSARY };
