/* District rules. Today = ordinance effective May 18, 2025. New = December 3, 2026 draft (Tables 6.03.B, 7.03.A, 11.01.B, 12.01.A). */
const NAMES={RP:"Rural Preservation",RE:"Rural Estate",SR:"Suburban Residential",NR:"Neighborhood Residential",MHP:"Manufactured Home Park",PUD:"Planned Unit Development",LI:"Light Industrial",I:"Industrial",VC:"Village Commercial",CC:"Commuter Commercial",MXU:"Mixed-Use Commercial",O:"Office","R-1A":"Residential","R-1B":"Residential","R-1C":"Residential","R-2":"Two-family Residential","R-3":"Multi-family Residential","R-4":"Mobile home park","C-1":"Commercial","C-5":"Freeway Commercial"};
const T={lot:"Smallest lot for one house",width:"Narrowest lot",duplex:"Duplexes",multi:"Buildings with 3 or more homes",adu:"Backyard or in-law unit (accessory dwelling unit, or ADU)",cluster:"Homes clustered on smaller lots",height:"Tallest building"};
const pudC="Only by rezoning, with mailed notice, public hearings and a Township Board vote";
const h35="35 ft or 2½ stories";
const no="Not allowed", oneFam={duplex:no,multi:no,adu:no,cluster:pudC,height:h35};
const TODAY={
RP:{lot:"120,000 sq ft (about 2¾ acres); 40,000 for lots created before January 6, 2000",width:"200 ft",...oneFam},
RE:{lot:"1 acre (43,560 sq ft)",width:"150 ft",...oneFam},
"R-1A":{lot:"8,000 sq ft (under ⅕ acre) with public water and sewer; 10,000 without",width:"80 ft with water and sewer",...oneFam},
"R-1B":{lot:"11,700 sq ft (about ¼ acre) with public water and sewer; 13,000 without",width:"90 ft with water and sewer; 100 ft without",...oneFam},
"R-1C":{lot:"20,000 sq ft (about ½ acre) with public water and sewer; 40,000 without",width:"100 ft",...oneFam,height:"35 ft"},
"R-2":{lot:"11,700 sq ft (about ¼ acre) with public water and sewer; 13,000 without",width:"90 ft with water and sewer; 100 ft without",duplex:"Allowed on lots of 17,550 sq ft or more",multi:no,adu:no,cluster:pudC,height:"35 ft or 3 stories"},
"R-3":{lot:"11,700 sq ft (about ¼ acre) with public water and sewer; 13,000 without",width:"90 ft with water and sewer; 100 ft without",duplex:"Allowed",multi:"Allowed on 30,000 sq ft or more, with 4,400 sq ft per home",adu:no,cluster:pudC,height:"Houses and duplexes: 35 ft. Buildings with 3 or more homes: 40 ft or 3 stories"},
"C-1":{multi:no,height:"30 ft / 2 stories"},VC:{multi:"Only as apartments above a business",height:"30 ft / 2 stories"},"C-5":{multi:no,height:"Up to 72 ft / 6 stories"},CC:{multi:no,height:"50 ft"},
MXU:{multi:"Allowed",height:"60 ft; up to 80 with bonuses or 100 with special approval"},O:{multi:no},LI:{multi:no},I:{multi:no}};
const rcd="Allowed on 3 acres or more, with up to 25% more homes. Planning Commission review, but no required hearing or mailed notice";
const adu="One per house, if the owner lives on site. Up to 864 sq ft (1,200 on more than 5 acres). The lot usually must meet the district’s minimum size";
const DRAFT={
RP:{lot:"120,000 sq ft (about 2¾ acres)",width:"200 ft",duplex:"Only in open-space developments",multi:no,adu,cluster:"Allowed on 10 acres or more, with no extra homes and half the land kept open. Planning Commission review, but no required hearing or mailed notice",height:h35},
RE:{lot:"40,000 sq ft (just under 1 acre)",width:"100 ft",duplex:"Only in cluster or open-space developments",multi:no,adu,cluster:rcd+". Needs public water and sewer, or an agreement to connect later",height:h35},
SR:{lot:"11,700 sq ft (about ¼ acre) with public sewer; 40,000 (just under 1 acre) without",width:"90 ft",duplex:"Allowed on corner lots at least 100 ft wide, with 11,700 sq ft or more",multi:"Only townhomes (up to 4 per building) in cluster developments",adu,cluster:rcd+". Needs public water and sewer, or an agreement to connect later",height:h35},
NR:{lot:"5,000 sq ft (about ⅛ acre)",width:"50 ft",duplex:"Allowed on lots of 5,000 sq ft or more",multi:"3–4 homes on corner lots of 8,000 sq ft; 5 or more on 30,000 sq ft, with 4,400 sq ft per home",adu,cluster:pudC,height:"Houses and duplexes: 35 ft or 2½ stories. Buildings with 3 or more homes: 45 ft or 3 stories"},
VC:{multi:"Allowed",height:"35 ft / 3 stories"},CC:{multi:no,height:"50 ft"},MXU:{multi:"Allowed",height:"60 ft; up to 80 with bonuses or 100 with special approval"},O:{multi:no},LI:{multi:no},I:{multi:no}};
/* one color scale for both maps; keep in step with scripts/mc_web2_shared.py */
const SCALE=[["#6fa65a","2¾-acre min. lots",["RP"]],["#b5d88a","1-acre min. lots",["RE"]],["#f1f2a8","About ½-acre min. lots with sewer",["R-1C"]],["#ffdf5e","About ¼-acre min. lots with sewer",["R-1B","SR"]],["#f39a35","Smaller lots, duplexes or apartments",["R-1A","R-2","R-3","NR"]],["#ab7645","Mobile home parks",["R-4","MHP"]],["#cbaae6","Planned developments",["PUD"]],["#6ba6dd","Business and mixed use",["C-1","C-5","VC","CC","MXU","O"]],["#b3b3b3","Industrial",["LI","I"]]];
const COL=Object.fromEntries(SCALE.flatMap(([c,,ds])=>ds.map(d=>[d,c])));
/* 2024 Master Plan future land use categories, in the order used by pairs.png */
const PLAN=["Parks and Open Space","Country Residential","Suburban Residential","Neighborhood Residential","Mixed-Use: Neighborhood Node","Mixed-Use: Core Connector","Mixed-Use: Town Center","Office","Industrial"];
const RENAME={"R-1B":"SR","R-1C":"SR","R-1A":"NR","R-2":"NR","R-3":"NR","R-4":"MHP"};
const DOCS=[["Draft zoning map (proposed)","https://www.plainfieldmi.org/DocumentCenter/View/1643"],["Draft zoning ordinance (proposed)","https://www.plainfieldmi.org/DocumentCenter/View/1644"],["Consultant’s summary memo, December 2, 2026 (download)","https://plainfieldchartertwpmi.api.civicclerk.com/v1/Meetings/GetAttachmentFile(fileId=6640)"],["Hearing files for December 8, 2026","https://plainfieldchartertwpmi.portal.civicclerk.com/event/2357/files"],["Current zoning map","https://www.plainfieldmi.org/DocumentCenter/View/336/Plainfield-Charter-Township-Zoning-Map-PDF"],["Current zoning ordinance, May 2025","https://www.plainfieldmi.org/DocumentCenter/View/339/Zoning-Ordinance---May-18-2025-PDF"],["2024 Master Plan","https://www.plainfieldmi.org/DocumentCenter/View/330/2024-Plainfield-Master-Plan-PDF"],["2024 Future Land Use Map","https://www.plainfieldmi.org/DocumentCenter/View/331/2024-Future-Land-Use-Map-PDF"],["Planning Commission agendas and minutes","https://plainfieldchartertwpmi.portal.civicclerk.com/?category_id=33"]];

/* what a rezoning would mean, in one line: [headline, detail] */
const MEANS={
"RE|SR":["Lots could be much smaller where there’s sewer.","With public sewer, the smallest lot would drop from 1 acre to about ¼ acre. Without it, just under 1 acre."],
"RP|RE":["Lots could be smaller.","The smallest lot would drop from about 2¾ acres to just under 1 acre."],
"RP|SR":["Lots could be much smaller.","The smallest lot would drop from about 2¾ acres to about ¼ acre with public sewer, or just under 1 acre without it."],
"R-1B|NR":["Smaller lots and more kinds of housing.","The smallest lot would drop from about ¼ acre to about ⅛ acre. Duplexes and some apartment buildings would be allowed."],
"R-1C|NR":["Smaller lots and more kinds of housing.","The smallest lot with water and sewer would drop from about ½ acre to about ⅛ acre. Duplexes and some apartment buildings would be allowed."],
"R-1A|SR":["New lots would have to be larger.","The smallest lot with public water and sewer would rise from 8,000 to 11,700 sq ft."],
"RE|RP":["New lots would have to be larger.","The smallest lot would rise from 1 acre to about 2¾ acres."],
"R-1A|RP":["New lots would have to be much larger.","The smallest lot would rise from 8,000 or 10,000 sq ft to about 2¾ acres."],
"R-1B|RP":["New lots would have to be much larger.","The smallest lot would rise from about ¼ acre to about 2¾ acres."],
"R-1C|RP":["New lots would have to be much larger.","The smallest lot would rise from about ½ acre with water and sewer to about 2¾ acres."],
"R-1B|RE":["New lots would have to be larger.","The smallest lot would rise from about ¼ acre to just under 1 acre."],
"R-1B|VC":["This residential land would become a business district.","Shops, offices and apartment buildings would be allowed. Existing houses could stay."]};
