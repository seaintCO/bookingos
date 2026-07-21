"use client";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  RotateCcw,
  Trash2,
  Workflow,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { estimateTotals } from "@/lib/office-platform";
import { BookingLink } from "@/components/ui/premium-cta";
import Link from "next/link";
type Task = {
  id: number;
  title: string;
  status: "todo" | "progress" | "done";
  assignee: string;
  priority: "low" | "normal" | "high";
  due: string;
};
const initialTasks = (es: boolean): Task[] => [
  {
    id: 1,
    title: es ? "Revisar prospecto" : "Review lead",
    status: "todo",
    assignee: "Maya",
    priority: "high",
    due: "",
  },
  {
    id: 2,
    title: es ? "Confirmar visita" : "Confirm site visit",
    status: "todo",
    assignee: "Luis",
    priority: "normal",
    due: "",
  },
  {
    id: 3,
    title: es ? "Preparar medidas" : "Prepare measurements",
    status: "todo",
    assignee: "Luis",
    priority: "normal",
    due: "",
  },
  {
    id: 4,
    title: es ? "Crear cotización" : "Draft estimate",
    status: "todo",
    assignee: "Maya",
    priority: "normal",
    due: "",
  },
  {
    id: 5,
    title: es ? "Preparar seguimiento" : "Draft follow-up",
    status: "todo",
    assignee: "Jordan",
    priority: "low",
    due: "",
  },
];
const labels = {
  en: {
    demo: "Live product preview — sample data stays in your browser.",
    steps: [
      "Lead",
      "Booking",
      "Project",
      "Tasks",
      "Automations",
      "Estimate",
      "Activity",
    ],
    service: "Service",
    services: [
      "Kitchen remodel",
      "Bathroom remodel",
      "Painting",
      "Deck or fence",
    ],
    details: "Fictional project details",
    location: "Location",
    locations: ["Nashville", "Franklin", "Outside service area"],
    timeline: "Timeline",
    timelines: ["Within 30 days", "1–3 months", "Researching"],
    budget: "Budget range",
    budgets: ["Under $2,500", "$2,500–$10,000", "Over $10,000"],
    photos: "Sample photos",
    upload: "Simulate photo uploads",
    remove: "Remove sample photo",
    continue: "Continue",
    back: "Back",
    qualification: "Deterministic qualification",
    qualified: "Project qualified",
    needsReview: "Needs owner review",
    reasons: [
      "Location is inside the configured service area",
      "Required project details are complete",
      "Timeline is actionable",
      "Budget range is recorded",
      "Project photos are available",
    ],
    date: "Estimate date",
    time: "Arrival window",
    confirm: "Confirm appointment",
    reschedule: "Reschedule",
    created: "Fictional project created",
    customer: "Customer",
    appointment: "Appointment",
    taskTitle: "Task title",
    addTask: "Add task",
    todo: "To do",
    progress: "In progress",
    done: "Done",
    agent: "Automation",
    agents: [
      "Lead response",
      "Project qualification",
      "Estimate scheduling",
      "Customer follow-up",
      "Email draft",
      "Task coordination",
    ],
    message: "Fictional customer message",
    messagePlaceholder: "I need help remodeling my bathroom next month.",
    run: "Run workflow",
    trigger: "Trigger received",
    reviewed: "Information reviewed",
    proposed: "Proposed action",
    approval: "Approval required",
    result: "Result",
    approvalValue: "Yes — before any external send",
    agentResult:
      "Draft prepared locally. No email, call, message, or calendar update was sent.",
    quantity: "Quantity",
    unit: "Unit",
    material: "Material / unit",
    labor: "Labor / unit",
    markup: "Markup %",
    tax: "Tax %",
    subtotal: "Subtotal",
    total: "Total",
    fictional: "Fictional demonstration values",
    complete: "Complete workflow",
    summary: [
      "Lead captured",
      "Project qualified",
      "Estimate appointment booked",
      "Project created",
      "Tasks assigned",
      "Reply drafted",
      "Estimate prepared",
    ],
    reset: "Reset sandbox",
    book: "Book a consultation",
    packages: "View packages",
    required: "Complete all required lead fields and add a sample photo.",
    bookingRequired: "Select a date and time.",
    activity: "Activity history",
    loadSample: "Load a sample lead",
  },
  es: {
    demo: "Vista del producto — los datos de muestra permanecen en tu navegador.",
    steps: [
      "Prospecto",
      "Agenda",
      "Proyecto",
      "Tareas",
      "Automatizaciones",
      "Cotización",
      "Actividad",
    ],
    service: "Servicio",
    services: [
      "Remodelación de cocina",
      "Remodelación de baño",
      "Pintura",
      "Terraza o cerca",
    ],
    details: "Detalles ficticios del proyecto",
    location: "Ubicación",
    locations: ["Nashville", "Franklin", "Fuera del área de servicio"],
    timeline: "Plazo",
    timelines: ["Dentro de 30 días", "1–3 meses", "Solo investigando"],
    budget: "Rango de presupuesto",
    budgets: ["Menos de $2,500", "$2,500–$10,000", "Más de $10,000"],
    photos: "Fotos de muestra",
    upload: "Simular carga de fotos",
    remove: "Eliminar foto de muestra",
    continue: "Continuar",
    back: "Atrás",
    qualification: "Calificación determinística",
    qualified: "Proyecto calificado",
    needsReview: "Requiere revisión del dueño",
    reasons: [
      "La ubicación está dentro del área configurada",
      "Los detalles requeridos están completos",
      "El plazo permite actuar",
      "El rango de presupuesto está registrado",
      "Hay fotos del proyecto",
    ],
    date: "Fecha de cotización",
    time: "Horario de llegada",
    confirm: "Confirmar cita",
    reschedule: "Cambiar horario",
    created: "Proyecto ficticio creado",
    customer: "Cliente",
    appointment: "Cita",
    taskTitle: "Título de tarea",
    addTask: "Agregar tarea",
    todo: "Por hacer",
    progress: "En progreso",
    done: "Terminada",
    agent: "Automatización",
    agents: [
      "Respuesta a prospectos",
      "Calificación del proyecto",
      "Agenda de cotización",
      "Seguimiento al cliente",
      "Borrador de email",
      "Coordinación de tareas",
    ],
    message: "Mensaje ficticio del cliente",
    messagePlaceholder: "Necesito ayuda para remodelar mi baño el próximo mes.",
    run: "Ejecutar flujo",
    trigger: "Activador recibido",
    reviewed: "Información revisada",
    proposed: "Acción propuesta",
    approval: "Requiere aprobación",
    result: "Resultado",
    approvalValue: "Sí — antes de cualquier envío externo",
    agentResult:
      "Borrador preparado localmente. No se envió email, llamada, mensaje ni actualización de calendario.",
    quantity: "Cantidad",
    unit: "Unidad",
    material: "Material / unidad",
    labor: "Mano de obra / unidad",
    markup: "Margen %",
    tax: "Impuesto %",
    subtotal: "Subtotal",
    total: "Total",
    fictional: "Valores ficticios de demostración",
    complete: "Recorrido completo",
    summary: [
      "Prospecto capturado",
      "Proyecto calificado",
      "Cita de cotización agendada",
      "Proyecto creado",
      "Tareas asignadas",
      "Respuesta redactada",
      "Cotización preparada",
    ],
    reset: "Reiniciar sandbox",
    book: "Agendar una consulta",
    packages: "Ver paquetes",
    required: "Completa los campos requeridos y agrega una foto de muestra.",
    bookingRequired: "Selecciona una fecha y un horario.",
    activity: "Historial de actividad",
    loadSample: "Cargar prospecto de muestra",
  },
} as const;

export function LaunchSandbox() {
  const { locale } = useLocale();
  const es = locale === "es",
    t = labels[locale];
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [details, setDetails] = useState("");
  const [location, setLocation] = useState("");
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");
  const [photos, setPhotos] = useState<number[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [booked, setBooked] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [agent, setAgent] = useState(0);
  const [message, setMessage] = useState("");
  const [agentRan, setAgentRan] = useState(false);
  const [qty, setQty] = useState(120),
    [material, setMaterial] = useState(3.1),
    [labor, setLabor] = useState(2.25),
    [markup, setMarkup] = useState(20),
    [tax, setTax] = useState(9.25);
  const [error, setError] = useState("");
  const [activity, setActivity] = useState<string[]>([]);
  const qualified = Boolean(
    service &&
    details.trim() &&
    location &&
    timeline &&
    budget &&
    photos.length,
  );
  const reasons = [
    location && location !== t.locations[2],
    Boolean(details.trim()),
    timeline && timeline !== t.timelines[2],
    Boolean(budget),
    photos.length > 0,
  ];
  const estimate = useMemo(
    () => estimateTotals([{ quantity: qty, labor, material, markup }], tax),
    [qty, labor, material, markup, tax],
  );
  const log = (en: string, spanish: string) =>
    setActivity((current) => [es ? spanish : en, ...current]);
  const go = (next: number) => {
    if (step === 0 && !qualified) {
      setError(t.required);
      return;
    }
    setError("");
    setStep(next);
  };
  const confirm = () => {
    if (!date || !time) {
      setError(t.bookingRequired);
      return;
    }
    setBooked(true);
    if (!tasks.length) setTasks(initialTasks(es));
    log(
      "Appointment confirmed and project created",
      "Cita confirmada y proyecto creado",
    );
    setError("");
    setStep(2);
  };
  const reset = () => {
    setStep(0);
    setService("");
    setDetails("");
    setLocation("");
    setTimeline("");
    setBudget("");
    setPhotos([]);
    setDate("");
    setTime("");
    setBooked(false);
    setTasks([]);
    setNewTask("");
    setAgentRan(false);
    setMessage("");
    setActivity([]);
    setError("");
  };
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        title: newTask,
        status: "todo",
        assignee: "Maya",
        priority: "normal",
        due: "",
      },
    ]);
    log(`Task created: ${newTask}`, `Tarea creada: ${newTask}`);
    setNewTask("");
  };
  const updateTask = (id: number, patch: Partial<Task>) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, ...patch } : task)),
    );
    log("Task updated", "Tarea actualizada");
  };
  const runAgent = () => {
    setAgentRan(true);
    if (!message.trim())
      setMessage(
        es
          ? "Necesito una cotización para este proyecto."
          : "I need an estimate for this project.",
      );
    log(
      `${t.agents[agent]} prepared a draft`,
      `${t.agents[agent]} preparó un borrador`,
    );
  };
  const loadSample = () => {
    setService(t.services[1]);
    setLocation(t.locations[0]);
    setTimeline(t.timelines[0]);
    setBudget(t.budgets[1]);
    setDetails(
      es
        ? "Remodelar baño principal, reemplazar azulejo y actualizar la regadera."
        : "Remodel the primary bathroom, replace tile, and update the shower.",
    );
    setPhotos([1, 2, 3]);
    setError("");
  };
  return (
    <section className="launch-sandbox" id="sandbox">
      <header className="launch-sandbox-head">
        <div>
          <span className="demo-label">BOOKING OS · SANDBOX</span>
          <p>
            <i />
            {t.demo}
          </p>
        </div>
        <button onClick={reset}>
          <RotateCcw size={14} />
          {t.reset}
        </button>
      </header>
      <div className="launch-sandbox-layout">
        <nav aria-label="Sandbox workflow">
          {t.steps.map((label, index) => (
            <button
              className={
                step === index ? "active" : index < step ? "complete" : ""
              }
              onClick={() => setStep(index)}
              key={label}
            >
              <span>{index < step ? <Check size={13} /> : index + 1}</span>
              {label}
            </button>
          ))}
        </nav>
        <select
          className="launch-mobile-step"
          aria-label="Sandbox step"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        >
          {t.steps.map((label, index) => (
            <option value={index} key={label}>
              {index + 1}. {label}
            </option>
          ))}
        </select>
        <main className="launch-workspace">
          {step === 0 && (
            <>
              <Heading n="01" title={t.steps[0]} />
              <div className="launch-sample-bar">
                <span>{es ? "¿Quieres probar el sistema rápido?" : "Want to see the system work quickly?"}</span>
                <button onClick={loadSample}>{t.loadSample}</button>
              </div>
              <div className="launch-form-grid">
                <Field label={t.service}>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option value="">—</option>
                    {t.services.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </Field>
                <Field label={t.location}>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  >
                    <option value="">—</option>
                    {t.locations.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </Field>
                <Field label={t.timeline}>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option value="">—</option>
                    {t.timelines.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </Field>
                <Field label={t.budget}>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    <option value="">—</option>
                    {t.budgets.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </Field>
                <Field label={t.details} wide>
                  <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </Field>
              </div>
              <div className="launch-photos">
                <div>
                  <Camera />
                  <b>{t.photos}</b>
                </div>
                {photos.map((photo) => (
                  <span key={photo}>
                    <Camera />
                    <button
                      aria-label={`${t.remove} ${photo}`}
                      onClick={() =>
                        setPhotos((current) =>
                          current.filter((x) => x !== photo),
                        )
                      }
                    >
                      <Trash2 />
                    </button>
                  </span>
                ))}
                {!photos.length && (
                  <button onClick={() => setPhotos([1, 2, 3])}>
                    {t.upload}
                  </button>
                )}
              </div>
              <div className="qualification-panel">
                <b>{t.qualification}</b>
                <strong className={qualified ? "good" : "review"}>
                  {qualified ? t.qualified : t.needsReview}
                </strong>
                {t.reasons.map((reason, index) => (
                  <span className={reasons[index] ? "pass" : ""} key={reason}>
                    {reasons[index] ? <Check /> : <i />}
                    {reason}
                  </span>
                ))}
              </div>
              <Actions next={() => go(1)} t={t} />
            </>
          )}
          {step === 1 && (
            <>
              <Heading n="02" title={t.steps[1]} />
              <div className="booking-box">
                <Field label={t.date}>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setBooked(false);
                    }}
                  />
                </Field>
                <Field label={t.time}>
                  <select
                    value={time}
                    onChange={(e) => {
                      setTime(e.target.value);
                      setBooked(false);
                    }}
                  >
                    <option value="">—</option>
                    <option>9:00 AM</option>
                    <option>11:30 AM</option>
                    <option>2:30 PM</option>
                    <option>4:00 PM</option>
                  </select>
                </Field>
                <button className="launch-primary" onClick={confirm}>
                  <CalendarDays />
                  {booked ? t.reschedule : t.confirm}
                </button>
              </div>
              <Actions
                back={() => setStep(0)}
                next={booked ? () => setStep(2) : confirm}
                t={t}
              />
            </>
          )}
          {step === 2 && (
            <>
              <Heading n="03" title={t.created} />
              <div className="project-record">
                {[
                  [t.customer, "Alex Morgan"],
                  [t.service, service],
                  [t.appointment, `${date} · ${time}`],
                  [t.location, location],
                  [t.details, details],
                  [t.photos, String(photos.length)],
                  [t.qualification, qualified ? t.qualified : t.needsReview],
                ].map(([a, b]) => (
                  <div key={a}>
                    <small>{a}</small>
                    <b>{b}</b>
                  </div>
                ))}
              </div>
              <Actions back={() => setStep(1)} next={() => setStep(3)} t={t} />
            </>
          )}
          {step === 3 && (
            <>
              <Heading n="04" title={t.steps[3]} />
              <div className="task-add">
                <input
                  aria-label={t.taskTitle}
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder={t.taskTitle}
                />
                <button onClick={addTask}>
                  <Plus />
                  {t.addTask}
                </button>
              </div>
              <div className="launch-task-board">
                {(["todo", "progress", "done"] as const).map((status) => (
                  <section key={status}>
                    <b>
                      {status === "todo"
                        ? t.todo
                        : status === "progress"
                          ? t.progress
                          : t.done}
                    </b>
                    {tasks
                      .filter((x) => x.status === status)
                      .map((task) => (
                        <article key={task.id}>
                          <input
                            aria-label={t.taskTitle}
                            value={task.title}
                            onChange={(e) =>
                              updateTask(task.id, { title: e.target.value })
                            }
                          />
                          <div>
                            <select
                              aria-label="Assignee"
                              value={task.assignee}
                              onChange={(e) =>
                                updateTask(task.id, {
                                  assignee: e.target.value,
                                })
                              }
                            >
                              <option>Maya</option>
                              <option>Luis</option>
                              <option>Jordan</option>
                            </select>
                            <select
                              aria-label="Priority"
                              value={task.priority}
                              onChange={(e) =>
                                updateTask(task.id, {
                                  priority: e.target.value as Task["priority"],
                                })
                              }
                            >
                              <option value="low">Low</option>
                              <option value="normal">Normal</option>
                              <option value="high">High</option>
                            </select>
                          </div>
                          <input
                            aria-label="Due date"
                            type="date"
                            value={task.due}
                            onChange={(e) =>
                              updateTask(task.id, { due: e.target.value })
                            }
                          />
                          <select
                            aria-label="Status"
                            value={task.status}
                            onChange={(e) =>
                              updateTask(task.id, {
                                status: e.target.value as Task["status"],
                              })
                            }
                          >
                            <option value="todo">{t.todo}</option>
                            <option value="progress">{t.progress}</option>
                            <option value="done">{t.done}</option>
                          </select>
                        </article>
                      ))}
                  </section>
                ))}
              </div>
              <Actions back={() => setStep(2)} next={() => setStep(4)} t={t} />
            </>
          )}
          {step === 4 && (
            <>
              <Heading n="05" title={t.steps[4]} />
              <div className="agent-workspace">
                <aside>
                  {t.agents.map((name, index) => (
                    <button
                      className={agent === index ? "active" : ""}
                      onClick={() => {
                        setAgent(index);
                        setAgentRan(false);
                      }}
                      key={name}
                    >
                      <Workflow />
                      {name}
                    </button>
                  ))}
                </aside>
                <section>
                  <Field label={t.message} wide>
                    <textarea
                      value={message}
                      placeholder={t.messagePlaceholder}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </Field>
                  <button className="launch-primary" onClick={runAgent}>
                    <Workflow />
                    {t.run}
                  </button>
                  {agentRan && (
                    <dl>
                      <div>
                        <dt>{t.trigger}</dt>
                        <dd>{message}</dd>
                      </div>
                      <div>
                        <dt>{t.reviewed}</dt>
                        <dd>
                          {service} · {location} · {timeline}
                        </dd>
                      </div>
                      <div>
                        <dt>{t.proposed}</dt>
                        <dd>
                          {agent === 0
                            ? t.messagePlaceholder
                            : agent === 1
                              ? t.qualified
                              : agent === 2
                                ? `${date} · ${time}`
                                : agent === 5
                                  ? t.addTask
                                  : t.confirm}
                        </dd>
                      </div>
                      <div>
                        <dt>{t.approval}</dt>
                        <dd>{t.approvalValue}</dd>
                      </div>
                      <div>
                        <dt>{t.result}</dt>
                        <dd>{t.agentResult}</dd>
                      </div>
                    </dl>
                  )}
                </section>
              </div>
              <Actions back={() => setStep(3)} next={() => setStep(5)} t={t} />
            </>
          )}
          {step === 5 && (
            <>
              <Heading n="06" title={t.steps[5]} />
              <span className="demo-label">{t.fictional}</span>
              <div className="estimate-editor">
                {[
                  [t.quantity, qty, setQty],
                  [t.material, material, setMaterial],
                  [t.labor, labor, setLabor],
                  [t.markup, markup, setMarkup],
                  [t.tax, tax, setTax],
                ].map(([label, value, setter]) => (
                  <Field label={String(label)} key={String(label)}>
                    <input
                      type="number"
                      min="0"
                      value={Number(value)}
                      onChange={(e) =>
                        (setter as (n: number) => void)(Number(e.target.value))
                      }
                    />
                  </Field>
                ))}
              </div>
              <div className="estimate-result">
                <div>
                  <span>{t.quantity}</span>
                  <b>{qty} sq ft</b>
                </div>
                <div>
                  <span>{t.subtotal}</span>
                  <b>${estimate.subtotal.toFixed(2)}</b>
                </div>
                <div>
                  <span>{t.tax}</span>
                  <b>${estimate.tax.toFixed(2)}</b>
                </div>
                <div>
                  <span>{t.total}</span>
                  <b>${estimate.total.toFixed(2)}</b>
                </div>
              </div>
              <Actions
                back={() => setStep(4)}
                next={() => {
                  log("Estimate prepared", "Cotización preparada");
                  setStep(6);
                }}
                t={t}
              />
            </>
          )}
          {step === 6 && (
            <>
              <Heading n="07" title={t.complete} />
              <div className="completion-list">
                {t.summary.map((x) => (
                  <span key={x}>
                    <Check />
                    {x}
                  </span>
                ))}
              </div>
              <div className="activity-feed">
                <b>{t.activity}</b>
                {activity.length ? (
                  activity.map((x, i) => (
                    <span key={`${x}-${i}`}>
                      <i />
                      {x}
                    </span>
                  ))
                ) : (
                  <span>—</span>
                )}
              </div>
              <div className="completion-actions">
                <button className="launch-secondary" onClick={reset}>
                  <RotateCcw />
                  {t.reset}
                </button>
                <BookingLink ariaLabel={t.book}>{t.book}</BookingLink>
                <Link href="/packages">
                  {t.packages}
                  <ArrowRight />
                </Link>
              </div>
            </>
          )}
          {error && (
            <p className="launch-error" role="alert">
              {error}
            </p>
          )}
        </main>
        <aside className="launch-context">
          <span className="demo-label">
            {String(step + 1).padStart(2, "0")} / 07
          </span>
          <h3>{t.steps[step]}</h3>
          <div className="context-progress">
            <i style={{ width: `${((step + 1) / 7) * 100}%` }} />
          </div>
          <p>{qualified ? t.qualified : t.needsReview}</p>
          <p>{booked ? `${date} · ${time}` : "—"}</p>
          <p>
            {tasks.length} {t.steps[3].toLowerCase()}
          </p>
        </aside>
      </div>
    </section>
  );
}
function Heading({ n, title }: { n: string; title: string }) {
  return (
    <header className="launch-heading">
      <span>{n}</span>
      <h2>{title}</h2>
    </header>
  );
}
function Field({
  label,
  wide = false,
  children,
}: {
  label: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={wide ? "wide" : ""}>
      {label}
      {children}
    </label>
  );
}
function Actions({
  back,
  next,
  t,
}: {
  back?: () => void;
  next: () => void;
  t: typeof labels.en | typeof labels.es;
}) {
  return (
    <footer className="launch-actions">
      {back && (
        <button className="launch-secondary" onClick={back}>
          <ChevronLeft />
          {t.back}
        </button>
      )}
      <button className="launch-primary" onClick={next}>
        {t.continue}
        <ChevronRight />
      </button>
    </footer>
  );
}
