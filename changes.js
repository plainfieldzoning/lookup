/* Old vs. new rulebook. Each row: [topic, today, proposed, source today, source draft].
   Pages are PDF pages. Today = ordinance effective May 18, 2025. Draft = December 3, 2026. Every row was read against both texts December 28, 2026. */
const RULES=[
["Districts",[
["Number of districts","17 districts, plus 5 overlays with extra rules","12 districts, plus 3 overlays (rivers, floodplain and wellhead)","§5.01, p. 101","§5.01, p. 87"],
["Residential districts","R-1B and R-1C; R-1A, R-2 and R-3; R-4 for mobile home parks","R-1B and R-1C become Suburban Residential. R-1A, R-2 and R-3 become Neighborhood Residential. R-4 becomes Manufactured Home Park","§5.01, p. 101","§5.01, p. 87; consultant memo, p. 2"],
["Commercial districts","C-1 and C-5 are separate districts","Both are dropped. The memo says C-1 land becomes Village or Commuter Commercial, and C-5 land becomes Commuter Commercial","§5.01, p. 101","§5.01, p. 87; consultant memo, p. 2"],
["10 Mile Road and East Beltline overlays","Separate overlay districts","Dropped as districts. The memo says their special setback, landscaping and sign rules move elsewhere in the ordinance","§5.01, p. 101","Consultant memo, p. 2"],
["Uses allowed only with special conditions","Their own category, with their own chapter","The category is dropped. Those uses become permitted uses with rules attached, or special land uses that need a hearing","Table of uses, p. 104","§6.02, p. 90; consultant memo, p. 2"],
["Length","38 chapters, 340 pages","21 chapters, 267 pages","Consultant memo, p. 2","Consultant memo, p. 2"]]],
["Homes and housing types",[
["Accessory dwelling units (ADUs)","Allowed only in Mixed-Use Commercial","One per lot with a house in all residential districts except mobile home parks. Up to 864 sq ft (1,200 on more than 5 acres), no more than 60% of the main home’s floor area, and no more than 2 bedrooms","Table of uses, p. 104","Table 6.02.A, p. 91; §12.03, p. 155"],
["ADU owners and renters","No separate rules found","The owner must live in one of the two homes. No rentals shorter than 27 days. Township staff approve a sketch plan","—","§12.03, p. 156"],
["Duplexes","Only in R-2 and R-3","Any Neighborhood Residential lot of 5,000 sq ft; corner lots in Suburban Residential; and some cluster or open-space developments","Table of uses, p. 105","Table 6.02.A, p. 91; Table 6.03.B, p. 92; §12.04, p. 156"],
["Buildings with 3 or 4 homes","Treated as apartments: only in R-3 and Mixed-Use Commercial","Neighborhood Residential corner lots of 8,000 sq ft. Also Village and Mixed-Use Commercial","Table of uses, p. 105","Table 6.03.B, p. 92; §12.05, p. 157"],
["Buildings with 5 or more homes","Only in R-3 and Mixed-Use Commercial","Neighborhood Residential, on 30,000 sq ft or more with 4,400 sq ft per home. Also Village and Mixed-Use Commercial","Table of uses, p. 105","Table 6.03.B, p. 92; §12.06, p. 160"],
["Space between apartment buildings on one lot","35 ft between sides; 80 ft behind a building","10 ft","§12.06, p. 130","§12.06, p. 161"],
["Smallest house","One-story: 960 sq ft with a full basement, 1,040 without","720 sq ft on the first floor","§3.11, p. 65","§12.02, p. 154"],
["Smallest duplex or apartment","Duplex: 780 sq ft on the first floor. Apartment: 500, 750 or 900 sq ft for 1, 2 or 3 bedrooms","Duplex: 450 sq ft per home. Apartment: 350, 500 or 750 sq ft for 1, 2 or 3 bedrooms","§11.08, p. 126; §12.06, p. 130","§12.04, p. 156; §12.06, p. 160"],
["How much of a lot buildings can cover","25% in R-2, and in R-1A with public water and sewer","In Neighborhood Residential: 40% for houses, 50% for duplexes and apartments","§8.05, p. 116; §11.05, p. 125","Table 6.03.B, p. 92"],
["Setbacks in Rural Preservation","70 ft front, 100 ft rear","40 ft front, 60 ft rear, the same as Rural Estate","§6.05, p. 111","Table 6.03.B, p. 92"]]],
["Clustered homes and planned developments",[
["How homes can be clustered on smaller lots","By rezoning to a planned unit development (PUD)","Two new options need no rezoning: residential cluster developments in Rural Estate and Suburban Residential, and open-space developments in Rural Preservation and Rural Estate","Ch. 28, p. 211","Table 11.01.B, p. 143"],
["Who approves clustered homes","Planning Commission recommends, then the Township Board votes","Planning Commission, through site plan review. Subdivision plats and site condos still go to the Township Board","§28.05, p. 214","Table 11.01.B, p. 143; §18.02, p. 244"],
["Public hearing and mailed notice for clustered homes","Required, because it takes a rezoning. Notice goes to owners and occupants within 300 ft","Not required for the two new options. Still required for a PUD","§36.07, p. 329","§18.02, p. 244; §18.06, p. 255"],
["Smallest site","5 acres, unless waived","Cluster: 3 acres. Open-space: 10 acres. PUD: no minimum","§28.02, p. 212","§11.06, p. 146; §11.08, p. 151; §11.07, p. 147"],
["Number of homes in a cluster","Rural Estate: 1 per acre with public water and sewer. R-1A to R-4: no more than a regular layout. The township may grant up to 15% more for added benefits","The site’s area divided by the district’s smallest lot size, plus 25%","§28.05, p. 214–215","§11.06, p. 146"],
["Number of homes in an open-space development","No separate option","The same number the district allows, on half the land or less","—","§11.08, p. 151"],
["Land kept as open space","40% in RP, RE, R-1A, R-1B and R-1C","Cluster: 30%. Open-space: 50%. PUD: 30% in RE, SR and NR, though another section says 10%","§28.05, p. 215","§11.05, p. 145; §11.06, p. 146; §11.07, p. 147"],
["What counts as open space","Detention ponds don’t count. Half of wetlands and half of floodplains count","Detention ponds, wetlands and floodplains aren’t on the list of areas left out (floodways are)","§28.05, p. 215–216","§11.05, p. 144"],
["Design points test","Residential PUDs need at least 7 points for features such as trails or saved woodland","No points test. Projects must still fit the Master Plan","§28.02, p. 212","§11.02, p. 143"],
["Water and sewer for a cluster","Public water and sewer, unless waived","Public water and sewer, or an agreement approved by the Township Board to connect later","§28.05, p. 216","§11.06, p. 145–146"]]],
["Business and industrial land",[
["Housing in Village Commercial","Only apartments above a business","3–4 home buildings, apartment buildings, mixed-use buildings and live-work homes","§15.03, p. 138; §30.31, p. 257","§7.02 tables, p. 97–98"],
["Height in Village Commercial","30 ft or 2 stories","35 ft or 3 stories","§15.05, p. 139","Table 7.03.A, p. 99"],
["Setbacks in Village Commercial","Set by the Planning Commission, case by case","No more than 10 ft from the sidewalk in the Comstock Park downtown district, and no more than 40 ft from the front lot line elsewhere","§15.06, p. 139","§7.04, p. 100"],
["C-1 land that becomes Village or Commuter Commercial","30 ft or 2 stories; 75 ft front setback","Village: 35 ft or 3 stories. Commuter: 50 ft tall, 30 ft front setback","§14.05–14.06, p. 136","Table 7.03.A, p. 99"],
["C-5 land that becomes Commuter Commercial","Up to 72 ft or 6 stories","Up to 50 ft","§19.05, p. 159","Table 7.03.A, p. 99"],
["Smallest lot in Mixed-Use Commercial and Office","Mixed-Use: 3,000 sq ft, 30 ft wide. Office: 15,000 sq ft, 100 ft wide","No minimum","Table 16.05.A, p. 144; §20.06, p. 163","Table 7.03.A, p. 99"],
["Front setback for industrial buildings","75 ft in Industrial, and in Light Industrial on state highways and county primary roads. 50 ft on other roads in Light Industrial","35 ft","§21.06, p. 166–167; §22.06, p. 171","Table 7.03.A, p. 99"],
["Data processing centers","Permitted in C-1, VC, MXU, CC, Office and Light Industrial","Only in Industrial, as a special land use with a public hearing","Table of uses, p. 105","Table 7.02.A, p. 97; §18.03, p. 250"],
["Large solar farms","Rural Preservation and Rural Estate, with special conditions","Rural Preservation only, among residential districts","§6.03, p. 110; §7.03, p. 113","Table 6.02.A, p. 91"],
["Campgrounds","Rural Preservation and Rural Estate, as a special land use","Rural Preservation only, as a special land use","Table of uses, p. 105","Table 6.02.A, p. 91"]]],
["Reviews, roads and utilities",[
["Who reviews apartment site plans","Planning Commission, in R-3","Township staff, in Neighborhood Residential. Staff can send a project to the Planning Commission","§35.02, p. 316","Table 18.01.C, p. 244; §18.02, p. 244–245"],
["Who reviews business site plans","Planning Commission for C-1, C-5, Office and industrial. Staff for most Mixed-Use and Commuter Commercial","Staff for Village, Mixed-Use and Office. Planning Commission for industrial. The draft is inconsistent on Commuter Commercial","§35.02, p. 316","Table 18.01.C and §18.02, p. 244"],
["Traffic studies","The township may ask for “other studies” with a site plan","The township may ask for traffic studies, now named in the list. No project size requires one","§35.04, p. 319","§18.02, p. 248"],
["Second way in and out","No matching rule found","May be required for more than 30 homes","—","§15.07, p. 224"],
["Water and sewer for duplexes and apartments","Public water and sewer required in R-2 and R-3 (duplexes in R-2 can be exempted)","No matching rule found for a single building in Neighborhood or Suburban Residential. New subdivisions and site condos still need both, unless exempted","§11.07, p. 126; §12.07, p. 131","§6.05, p. 94"]]],
["What stays about the same",[
["Special land uses","The Planning Commission decides after a public hearing","No change","§29.02, p. 224","§18.03, p. 250"],
["Notice when a hearing is required","Newspaper notice, plus notice to owners and occupants within 300 ft, at least 15 days ahead","No change. For a rezoning of 11 or more adjacent properties, individual notices still aren’t required","§36.07, p. 329","§18.06, p. 255–256"],
["Garages, barns and sheds","Total size limit goes by lot size, such as 1,200 sq ft on half an acre or less","Same limits, but an ADU would count toward them","§3.01, p. 58","§3.01, p. 56–57; §12.03, p. 155"],
["Mobile homes outside licensed parks","Not allowed","No change","§3.11, p. 65","§12.02, p. 154"]]]
];
/* district changes shown one after another on the page, and offered first in the selector: [today, proposed] */
const CARDS=[
["Land moving to a different kind of district",[["RE","SR"],["R-1B","NR"],["RP","RE"],["RP","SR"],["R-1A","SR"],["RE","RP"],["R-1A","RP"],["R-1C","NR"],["R-1B","VC"]]],
["Districts that get a new name and new rules",[["R-1B","SR"],["R-1C","SR"],["R-1A","NR"],["R-3","NR"],["R-2","NR"]]],
["Districts that keep their name but get some new rules",[["RP","RP"],["RE","RE"],["VC","VC"]]]
];
/* shorter wording for the cards; the full rule is in the lookup table */
const SHORT=[
[pudC,"Only by rezoning, with a public hearing and mailed notice"],
[DRAFT.RP.cluster,"Allowed on 10 acres or more: same number of homes, half the land kept open. No required hearing or mailed notice"],
[DRAFT.RE.cluster,"Allowed on 3 acres or more, with up to 25% more homes. No required hearing or mailed notice"]
];
