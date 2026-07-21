"use client";

import { useState } from "react";
import { CalendarDays, Camera, Check, ChevronLeft, ChevronRight, MapPin, RotateCcw, Trash2 } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { heroDemoCopy } from "@/lib/i18n";

const serviceIds = ["kitchen", "bathroom", "painting", "outdoor"] as const;
type ServiceId = (typeof serviceIds)[number];

export function HeroSystem() {
  const { locale } = useLocale();
  const t = heroDemoCopy[locale];
  const [stage, setStage] = useState(0);
  const [service, setService] = useState<ServiceId | "">("");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<number[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [message, setMessage] = useState("");

  const reset = () => {
    setStage(0); setService(""); setDescription(""); setPhotos([]);
    setDate(""); setTime(""); setConfirmed(false); setMessage("");
  };
  const advance = () => {
    if (stage === 0 && !service) return setMessage(t.requiredService);
    if (stage === 1 && (!description.trim() || photos.length === 0)) return setMessage(t.requiredDetails);
    setMessage(""); setStage((current) => Math.min(2, current + 1));
  };
  const confirm = () => {
    if (!date || !time) return setMessage(t.requiredSchedule);
    setMessage(""); setConfirmed(true);
  };
  const addPhotos = () => setPhotos((current) => current.length ? current : [1, 2, 3]);

  return <div className="hero-product" aria-label={t.aria}>
    <header className="hero-product-top">
      <span className="hero-product-brand"><i /> {t.environment}</span>
      <span className="hero-product-live"><i /> {t.live}</span>
      <button className="hero-product-reset" onClick={reset} aria-label={t.reset}><RotateCcw size={14} /> <span>{t.reset}</span></button>
    </header>

    <div className="hero-product-company">
      <span>YC</span><div><b>{t.company}</b><small><MapPin size={11} /> {t.area}</small></div>
    </div>

    <div className="hero-stage-track" aria-label={`${t.stages[stage]} — ${stage + 1}/3`}>
      {t.stages.map((label, index) => <div className={index === stage ? "active" : index < stage || confirmed ? "complete" : ""} key={label}>
        <span>{index < stage || confirmed ? <Check size={12} /> : index + 1}</span><small>{label}</small>
      </div>)}
      <i style={{ width: confirmed ? "100%" : `${stage * 50}%` }} />
    </div>

    <div className="hero-product-content" aria-live="polite">
      {confirmed ? <div className="hero-confirmation">
        <span><Check size={24} /></span><small>{t.qualified}</small><h3>{t.confirmedTitle}</h3><p>{t.confirmedBody}</p>
        <div><Check size={15} /> {t.confirmation}</div>
        <button className="hero-primary-control" onClick={reset}><RotateCcw size={15} /> {t.startOver}</button>
      </div> : <>
        {stage === 0 && <section className="hero-demo-stage">
          <small>01 / 03</small><h3>{t.projectTitle}</h3><p>{t.projectBody}</p>
          <div className="hero-service-grid" role="group" aria-label={t.projectTitle}>{serviceIds.map((id) => <button className={service === id ? "selected" : ""} aria-pressed={service === id} onClick={() => { setService(id); setMessage(""); }} key={id}>{t.services[id]}<span>{service === id && <Check size={13} />}</span></button>)}</div>
        </section>}
        {stage === 1 && <section className="hero-demo-stage">
          <small>02 / 03</small><h3>{t.detailsTitle}</h3><p>{t.detailsBody}</p>
          <label className="hero-field">{t.description}<textarea value={description} onChange={(event) => { setDescription(event.target.value); setMessage(""); }} placeholder={t.descriptionPlaceholder} /></label>
          <div className="hero-upload"><div><Camera size={17} /><span><b>{t.photos}</b><small>{photos.length ? `${photos.length} ${t.photoCount}` : t.simulate}</small></span></div>
            {photos.length === 0 && <button onClick={addPhotos}>{t.simulate}</button>}
          </div>
          {photos.length > 0 && <div className="hero-photo-row">{photos.map((photo) => <div key={photo}><Camera size={18} /><button onClick={() => setPhotos((current) => current.filter((item) => item !== photo))} aria-label={`${t.remove} ${photo}`}><Trash2 size={13} /></button></div>)}</div>}
        </section>}
        {stage === 2 && <section className="hero-demo-stage">
          <small>03 / 03</small><h3>{t.scheduleTitle}</h3><p>{t.scheduleBody}</p>
          <div className="hero-schedule-grid">
            <label className="hero-field">{t.date}<span><CalendarDays size={16} /><input aria-label={t.date} type="date" value={date} onChange={(event) => { setDate(event.target.value); setMessage(""); }} /></span></label>
            <label className="hero-field">{t.time}<select aria-label={t.time} value={time} onChange={(event) => { setTime(event.target.value); setMessage(""); }}><option value="">—</option><option>9:00 AM</option><option>11:30 AM</option><option>2:30 PM</option><option>4:00 PM</option></select></label>
          </div>
          <div className="hero-qualified"><Check size={15} /><span><b>{t.qualified}</b><small>{t.services[service as ServiceId]} · {photos.length} {t.photoCount}</small></span></div>
        </section>}
        {message && <p className="hero-validation" role="alert">{message}</p>}
        <footer className="hero-stage-actions">
          {stage > 0 && <button className="hero-back-control" onClick={() => { setStage((current) => current - 1); setMessage(""); }}><ChevronLeft size={15} /> {t.back}</button>}
          <button className="hero-primary-control" onClick={stage === 2 ? confirm : advance}>{stage === 2 ? t.confirm : t.continue} <ChevronRight size={15} /></button>
        </footer>
      </>}
    </div>
  </div>;
}
