export type OrgRole="owner"|"administrator"|"manager"|"employee"|"viewer";
export type AutonomyMode="draft"|"ask"|"safe"|"custom";
export const consequentialActions=["send_estimate","change_pricing","purchase","delete_record","send_sensitive_message"] as const;
export function canManage(role:OrgRole){return ["owner","administrator","manager"].includes(role)}
export function canDelete(role:OrgRole){return ["owner","administrator"].includes(role)}
export function actionRequiresApproval(action:string,mode:AutonomyMode,explicitlyAllowed:string[]=[]){if((consequentialActions as readonly string[]).includes(action))return !explicitlyAllowed.includes(action);return mode==="draft"||mode==="ask"}
export function retryDelay(attempt:number,base=1000){return Math.min(base*2**Math.max(0,attempt-1),60000)}
export function idempotencyKey(orgId:string,agentId:string,eventId:string){return `${orgId}:${agentId}:${eventId}`}

export type EstimateItem={quantity:number;labor:number;material:number;markup:number};
export function estimateTotals(items:EstimateItem[],taxRate=0,discount=0,depositRate=0){
 const subtotal=items.reduce((sum,item)=>sum+(item.labor+item.material)*item.quantity*(1+item.markup/100),0);
 const taxable=Math.max(0,subtotal-discount);const tax=taxable*taxRate/100;const total=taxable+tax;const deposit=total*depositRate/100;
 return {subtotal,tax,total,deposit,balance:total-deposit};
}
const positive=(value:number,name:string)=>{if(!Number.isFinite(value)||value<0)throw new Error(`${name} must be a non-negative number`);return value};
export const calculators={
 squareFootage:(length:number,width:number)=>positive(length,"length")*positive(width,"width"),
 linearFootage:(lengths:number[])=>lengths.reduce((sum,value)=>sum+positive(value,"length"),0),
 paintGallons:(area:number,coverage=350,coats=2,waste=0)=>Math.ceil(positive(area,"area")*positive(coats,"coats")*(1+positive(waste,"waste")/100)/positive(coverage,"coverage")),
 flooring:(area:number,waste=10)=>positive(area,"area")*(1+positive(waste,"waste")/100),
 concreteYards:(lengthFt:number,widthFt:number,depthIn:number)=>positive(lengthFt,"length")*positive(widthFt,"width")*(positive(depthIn,"depth")/12)/27,
 drywallSheets:(area:number,sheetArea=32,waste=10)=>Math.ceil(positive(area,"area")*(1+positive(waste,"waste")/100)/positive(sheetArea,"sheet area")),
 roofingSquares:(area:number,waste=10)=>positive(area,"area")*(1+positive(waste,"waste")/100)/100,
 tile:(area:number,waste=10)=>positive(area,"area")*(1+positive(waste,"waste")/100),
 deckBoards:(widthFt:number,boardWidthIn=5.5,gapIn=.125)=>Math.ceil(positive(widthFt,"width")*12/(positive(boardWidthIn,"board width")+positive(gapIn,"gap"))),
 fenceMaterials:(lengthFt:number,postSpacingFt=8)=>({posts:Math.ceil(positive(lengthFt,"length")/positive(postSpacingFt,"spacing"))+1,rails:Math.ceil(positive(lengthFt,"length")/positive(postSpacingFt,"spacing"))*2}),
 waste:(quantity:number,percent:number)=>positive(quantity,"quantity")*(1+positive(percent,"percent")/100),
 laborHours:(quantity:number,ratePerHour:number)=>positive(quantity,"quantity")/positive(ratePerHour,"rate"),
 markupPrice:(cost:number,markup:number)=>positive(cost,"cost")*(1+positive(markup,"markup")/100),
 marginPrice:(cost:number,margin:number)=>{positive(cost,"cost");positive(margin,"margin");if(margin>=100)throw new Error("margin must be below 100");return cost/(1-margin/100)},
};

export const agentDefinitions=[
 {slug:"receptionist",name:"Receptionist Agent",does:"Answers web inquiries, collects customer information, requests photos, and creates leads.",trigger:"New web inquiry",access:"Lead details, services, service areas, and availability",actions:"Draft replies, create leads, request photos, suggest appointments",approval:"Sensitive messages and configured consequential actions",integration:"Calendar connection; telephony provider required for phone calls"},
 {slug:"email",name:"Email Agent",does:"Classifies connected inbox messages, links them to work, and drafts replies.",trigger:"New connected-inbox message",access:"Authorized inbox, leads, and projects",actions:"Classify, link records, and draft replies",approval:"Sending according to the organization policy",integration:"Gmail or Outlook OAuth"},
 {slug:"follow-up",name:"Follow-Up Agent",does:"Finds unanswered leads and prepares timely follow-up.",trigger:"Lead has no response within configured time",access:"Lead timeline and communication status",actions:"Draft or schedule follow-up; stop when a customer responds",approval:"Sending sensitive or out-of-policy messages",integration:"Connected email or messaging provider"},
 {slug:"booking",name:"Booking Agent",does:"Checks availability, suggests times, confirms appointments, and handles rescheduling requests.",trigger:"Qualified lead requests an appointment",access:"Availability and booking details",actions:"Suggest, reserve, confirm, and reschedule within policy",approval:"Exceptions outside configured availability",integration:"Calendar connection"},
 {slug:"qualification",name:"Qualification Agent",does:"Scores project fit with visible service, location, budget, timeline, and photo rules.",trigger:"Lead provides project details",access:"Lead answers, photos, and configured qualification rules",actions:"Score and explain fit; never silently reject",approval:"Rejecting or closing a lead",integration:"No external integration required"},
 {slug:"task-coordinator",name:"Task Coordinator",does:"Creates and assigns tasks from bookings, email, and project events.",trigger:"Configured booking or project event",access:"Projects, team capacity, task rules, and deadlines",actions:"Create tasks and alert managers about blocked or overdue work",approval:"Assignments outside configured rules",integration:"No external integration required"},
 {slug:"estimate-assistant",name:"Estimate Assistant",does:"Organizes measurements and scope and suggests estimate line items.",trigger:"Project scope or takeoff is ready",access:"Customer, project, measurements, templates, and costs",actions:"Draft line items and calculation notes",approval:"Pricing changes and every customer send",integration:"No external integration required"},
] as const;

export const catalog=["Booking systems","Office System","AI agents","Estimator","Calculators","Takeoff","Branding services","Marketing materials"] as const;
