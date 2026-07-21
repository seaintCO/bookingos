"use client";
import { AssessmentWizard } from "@/components/assessment-wizard";
import { PageShell } from "@/components/site-chrome";
import { useLocale } from "@/components/locale-provider";
export default function Assessment(){const{dictionary,locale}=useLocale();const t=dictionary.assessment;return <PageShell><section className="section-shell form-shell"><div className="form-info"><span className="eyebrow">{t.eyebrow}</span><h2>{t.title}</h2><p>{t.intro}</p><div className="details-bar"><div><b>6</b><span>{locale==='es'?'PREGUNTAS':'QUESTIONS'}</span></div><div><b>60 sec</b><span>{locale==='es'?'TIEMPO PROMEDIO':'AVERAGE TIME'}</span></div><div><b>{locale==='es'?'Instantánea':'Instant'}</b><span>{locale==='es'?'RECOMENDACIÓN':'RECOMMENDATION'}</span></div></div></div><AssessmentWizard/></section></PageShell>}
