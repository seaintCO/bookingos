"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Bot,
  Calculator,
  CalendarDays,
  Check,
  ClipboardList,
  LayoutDashboard,
  Plus,
  RotateCcw,
  Ruler,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import {
  agentDefinitions,
  calculators,
  catalog,
  estimateTotals,
} from "@/lib/office-platform";
import { BookingLink } from "@/components/ui/premium-cta";

const demoTasks = [
  { id: 1, title: "Confirm site access", status: "todo", assignee: "Maya" },
  { id: 2, title: "Measure kitchen", status: "progress", assignee: "Luis" },
  { id: 3, title: "Review estimate", status: "review", assignee: "Jordan" },
];
export function OfficePreview() {
  const { locale } = useLocale();
  const es = locale === "es";
  const tabs = es
    ? ["Tareas", "Agentes IA", "Cotizaciones", "Marca"]
    : ["Tasks", "AI Agents", "Estimating", "Brand"];
  const [active, setActive] = useState(0);
  return (
    <div className="office-preview">
      <div className="office-preview-tabs" role="tablist">
        {tabs.map((tab, index) => (
          <button
            role="tab"
            aria-selected={active === index}
            className={active === index ? "active" : ""}
            onClick={() => setActive(index)}
            key={tab}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="office-preview-body">
        {active === 0 && <TaskBoard compact />}
        {active === 1 && <AgentPanel />}
        {active === 2 && <EstimatePanel />}
        {active === 3 && <BrandPanel />}
      </div>
    </div>
  );
}
export function ExpansionSection() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <section className="office-expansion">
      <div className="section-shell">
        <div className="office-expansion-copy">
          <span className="eyebrow">
            {es ? "Creado para crecer" : "Built to expand"}
          </span>
          <h2>
            {es
              ? "Tu sistema de reservas también puede operar la oficina."
              : "Your booking system can run the office, too."}
          </h2>
          <p>
            {es
              ? "Agrega equipos, tareas, cotizaciones, takeoffs, branding y agentes especializados de IA conforme crece tu empresa."
              : "Add teams, tasks, estimates, takeoffs, branding, and specialized AI agents as your company grows."}
          </p>
          <Link className="button" href="/office">
            {es
              ? "Explorar la oficina completa"
              : "Explore the complete office"}
            <ArrowRight size={15} />
          </Link>
        </div>
        <OfficePreview />
      </div>
    </section>
  );
}

export function OfficePage() {
  const { locale } = useLocale();
  const es = locale === "es";
  const flow = es
    ? [
        "El prospecto entra",
        "La IA califica",
        "Se agenda la visita",
        "Se crea el proyecto",
        "Se asignan tareas",
        "Se prepara la cotización",
        "El dueño aprueba",
        "El cliente recibe noticias",
      ]
    : [
        "Lead enters",
        "AI qualifies",
        "Estimate is booked",
        "Project is created",
        "Tasks are assigned",
        "Estimate is prepared",
        "Owner approves",
        "Customer is updated",
      ];
  return (
    <PublicPage
      eyebrow="Booking OS Office"
      title={
        es
          ? "La oficina digital completa para contratistas."
          : "The complete digital office for contractors."
      }
      body={
        es
          ? "Conecta cada prospecto, proyecto, empleado y aprobación sin perder el control humano."
          : "Connect every lead, project, employee, and approval without losing human control."
      }
    >
      <div className="office-flow">
        {flow.map((item, index) => (
          <div key={item}>
            <span>{index + 1}</span>
            {item}
          </div>
        ))}
      </div>
      <OfficeSandbox />
      <div className="page-actions">
        <Link className="button" href="/office/sandbox">
          {es ? "Abrir sandbox" : "Open full sandbox"}
        </Link>
        <BookingLink
          ariaLabel={es ? "Solicitar cotización" : "Request a quote"}
        >
          {es ? "Solicitar cotización" : "Request a quote"}
        </BookingLink>
      </div>
    </PublicPage>
  );
}
export function OfficeSandbox() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [tasks, setTasks] = useState(demoTasks);
  const [name, setName] = useState("");
  const [view, setView] = useState<"board" | "list">("board");
  const add = () => {
    if (name.trim()) {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          title: name.trim(),
          status: "todo",
          assignee: "Unassigned",
        },
      ]);
      setName("");
    }
  };
  const metrics = [
    { Icon: Users, label: es ? "Equipo" : "Team", value: "4" },
    {
      Icon: ClipboardList,
      label: es ? "Tareas abiertas" : "Open tasks",
      value: String(tasks.length),
    },
    {
      Icon: CalendarDays,
      label: es ? "Próxima visita" : "Next visit",
      value: "2:30 PM",
    },
    { Icon: ShieldCheck, label: es ? "Aprobaciones" : "Approvals", value: "2" },
  ];
  return (
    <div className="office-sandbox">
      <header>
        <div>
          <span className="demo-label">
            {es
              ? "DATOS FICTICIOS · DEMOSTRACIÓN"
              : "FICTIONAL DATA · DEMONSTRATION"}
          </span>
          <h2>{es ? "Centro de operaciones" : "Operations center"}</h2>
        </div>
        <div className="view-toggle">
          <button
            className={view === "board" ? "active" : ""}
            onClick={() => setView("board")}
          >
            Kanban
          </button>
          <button
            className={view === "list" ? "active" : ""}
            onClick={() => setView("list")}
          >
            {es ? "Lista" : "List"}
          </button>
        </div>
      </header>
      <div className="office-metrics">
        {metrics.map(({ Icon, label, value }) => (
          <div key={label}>
            <Icon />
            <span>{label}</span>
            <b>{value}</b>
          </div>
        ))}
      </div>
      <div className="task-create">
        <input
          aria-label={es ? "Nueva tarea" : "New task"}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={es ? "Escribe una tarea..." : "Add a task..."}
        />
        <button onClick={add}>
          <Plus size={16} />
          {es ? "Crear" : "Create"}
        </button>
      </div>
      <TaskBoard tasks={tasks} view={view} />
      <div className="office-activity">
        <b>{es ? "Actividad reciente" : "Recent activity"}</b>
        <span>
          Qualification Agent ·{" "}
          {es ? "Proyecto calificado" : "Project qualified"}
        </span>
        <span>
          Maya · {es ? "Movió una tarea a revisión" : "Moved task to review"}
        </span>
        <span>
          Email Agent ·{" "}
          {es ? "Borrador esperando aprobación" : "Draft awaiting approval"}
        </span>
      </div>
    </div>
  );
}
function TaskBoard({
  compact = false,
  tasks = demoTasks,
  view = "board",
}: {
  compact?: boolean;
  tasks?: typeof demoTasks;
  view?: "board" | "list";
}) {
  const statuses = ["todo", "progress", "review"];
  return (
    <div className={`task-board ${compact ? "compact" : ""} ${view}`}>
      {statuses.map((status) => (
        <section key={status}>
          <b>
            {status === "todo"
              ? "TO DO"
              : status === "progress"
                ? "IN PROGRESS"
                : "REVIEW"}
          </b>
          {tasks
            .filter((task) => task.status === status)
            .map((task) => (
              <article key={task.id}>
                <span>{task.title}</span>
                <small>{task.assignee}</small>
              </article>
            ))}
        </section>
      ))}
    </div>
  );
}
function AgentPanel() {
  return (
    <div className="agent-mini">
      <Bot />
      <div>
        <b>Qualification Agent</b>
        <span>3 checks complete · approval policy active</span>
      </div>
      <em>ACTIVE</em>
      <div className="agent-log">
        <span>Service area matched</span>
        <span>Photos received</span>
        <span>Fit score explained</span>
      </div>
    </div>
  );
}
function EstimatePanel() {
  const total = estimateTotals(
    [{ quantity: 120, labor: 2.25, material: 3.1, markup: 20 }],
    9.25,
    25,
    30,
  );
  return (
    <div className="estimate-mini">
      <div>
        <span>Tile installation</span>
        <b>120 sq ft</b>
      </div>
      <div>
        <span>Subtotal</span>
        <b>${total.subtotal.toFixed(2)}</b>
      </div>
      <div>
        <span>Total</span>
        <b>${total.total.toFixed(2)}</b>
      </div>
      <small>
        <ShieldCheck size={13} /> OWNER APPROVAL REQUIRED
      </small>
    </div>
  );
}
function BrandPanel() {
  return (
    <div className="brand-mini">
      <div className="brand-card">
        <span>YOUR COMPANY</span>
        <b>
          Built right.
          <br />
          Booked easily.
        </b>
        <small>booking.example</small>
      </div>
      <div className="brand-swatches">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

export function AgentsPage({ slug }: { slug?: string }) {
  const { locale } = useLocale();
  const es = locale === "es";
  const selected = agentDefinitions.find((agent) => agent.slug === slug);
  if (selected)
    return (
      <PublicPage
        eyebrow={
          es ? "Trabajador digital especializado" : "Specialized digital worker"
        }
        title={selected.name}
        body={selected.does}
      >
        <AgentDetails agent={selected} es={es} />
      </PublicPage>
    );
  return (
    <PublicPage
      eyebrow={es ? "Agentes especializados" : "Specialized agents"}
      title={
        es
          ? "Trabajadores digitales con límites claros."
          : "Digital workers with clear boundaries."
      }
      body={
        es
          ? "Cada agente tiene activadores, acceso, herramientas, historial y políticas de aprobación visibles."
          : "Every agent has visible triggers, access, tools, history, and approval policies."
      }
    >
      <div className="agent-workflow">
        {agentDefinitions.map((agent, index) => (
          <Link href={`/ai-agents/${agent.slug}`} key={agent.slug}>
            <span>{index + 1}</span>
            <b>{agent.name}</b>
            <small>{agent.trigger}</small>
          </Link>
        ))}
      </div>
      <IntegrationTruth es={es} />
    </PublicPage>
  );
}
function AgentDetails({
  agent,
  es,
}: {
  agent: (typeof agentDefinitions)[number];
  es: boolean;
}) {
  const [ran, setRan] = useState(false);
  return (
    <div className="agent-details">
      <dl>
        {[
          [es ? "Activador" : "Trigger", agent.trigger],
          [es ? "Acceso" : "Access", agent.access],
          [es ? "Acciones" : "Actions", agent.actions],
          [es ? "Requiere aprobación" : "Requires approval", agent.approval],
          [es ? "Integración" : "Integration", agent.integration],
        ].map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="agent-sandbox">
        <span className="demo-label">SANDBOX · RULE-BASED MODE</span>
        <h3>{es ? "Probar el agente" : "Test the agent"}</h3>
        <button className="button" onClick={() => setRan(true)}>
          {es ? "Ejecutar escenario" : "Run scenario"}
        </button>
        {ran && (
          <div role="status">
            <Check />{" "}
            {es
              ? "Borrador creado. No se envió ninguna acción externa."
              : "Draft created. No external action was sent."}
          </div>
        )}
      </div>
      <BookingLink ariaLabel={es ? "Solicitar cotización" : "Request a quote"}>
        {es ? "Solicitar cotización" : "Request a quote"}
      </BookingLink>
    </div>
  );
}

export function EstimatingPage() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <PublicPage
      eyebrow={es ? "Cotizaciones precisas" : "Precise estimating"}
      title={
        es
          ? "Calcula, revisa y aprueba antes de enviar."
          : "Calculate, review, and approve before sending."
      }
      body={
        es
          ? "Crea versiones bilingües con costos reales, impuestos, descuentos y depósitos."
          : "Create bilingual versions with real costs, tax, discounts, and deposits."
      }
    >
      <EstimateBuilder />
      <CalculatorLab />
    </PublicPage>
  );
}
function EstimateBuilder() {
  const [q, setQ] = useState(100),
    [labor, setLabor] = useState(2),
    [material, setMaterial] = useState(3),
    [markup, setMarkup] = useState(20);
  const result = estimateTotals(
    [{ quantity: q, labor, material, markup }],
    9.25,
    0,
    30,
  );
  return (
    <div className="estimate-builder">
      <h2>Estimate draft</h2>
      <div className="estimate-inputs">
        <label>
          Quantity
          <input
            type="number"
            value={q}
            onChange={(e) => setQ(Number(e.target.value))}
          />
        </label>
        <label>
          Labor / unit
          <input
            type="number"
            value={labor}
            onChange={(e) => setLabor(Number(e.target.value))}
          />
        </label>
        <label>
          Material / unit
          <input
            type="number"
            value={material}
            onChange={(e) => setMaterial(Number(e.target.value))}
          />
        </label>
        <label>
          Markup %
          <input
            type="number"
            value={markup}
            onChange={(e) => setMarkup(Number(e.target.value))}
          />
        </label>
      </div>
      <dl>
        <div>
          <dt>Subtotal</dt>
          <dd>${result.subtotal.toFixed(2)}</dd>
        </div>
        <div>
          <dt>Tax</dt>
          <dd>${result.tax.toFixed(2)}</dd>
        </div>
        <div>
          <dt>Total</dt>
          <dd>${result.total.toFixed(2)}</dd>
        </div>
        <div>
          <dt>30% deposit</dt>
          <dd>${result.deposit.toFixed(2)}</dd>
        </div>
      </dl>
      <p className="approval-note">
        <ShieldCheck /> Owner approval required before sending
      </p>
    </div>
  );
}
function CalculatorLab() {
  const [type, setType] = useState("Square footage"),
    [a, setA] = useState(12),
    [b, setB] = useState(10);
  const options = [
    "Square footage",
    "Linear footage",
    "Paint coverage",
    "Flooring",
    "Concrete volume",
    "Drywall sheets",
    "Roofing squares",
    "Tile",
    "Deck boards",
    "Fence materials",
    "Waste percentage",
    "Labor hours",
    "Markup and margin",
  ];
  const result = useMemo(() => {
    switch (type) {
      case "Linear footage":
        return calculators.linearFootage([a, b]);
      case "Paint coverage":
        return calculators.paintGallons(a, b || 350);
      case "Flooring":
        return calculators.flooring(a, b);
      case "Concrete volume":
        return calculators.concreteYards(a, b, 4);
      case "Drywall sheets":
        return calculators.drywallSheets(a, 32, b);
      case "Roofing squares":
        return calculators.roofingSquares(a, b);
      case "Tile":
        return calculators.tile(a, b);
      case "Deck boards":
        return calculators.deckBoards(a, b);
      case "Fence materials":
        return calculators.fenceMaterials(a, b).posts;
      case "Waste percentage":
        return calculators.waste(a, b);
      case "Labor hours":
        return calculators.laborHours(a, b);
      case "Markup and margin":
        return calculators.markupPrice(a, b);
      default:
        return calculators.squareFootage(a, b);
    }
  }, [type, a, b]);
  return (
    <div className="calculator-lab">
      <div>
        <Calculator />
        <h2>Construction calculators</h2>
        <p>Imperial units · visible formulas · validated inputs</p>
      </div>
      <label>
        Calculator
        <select value={type} onChange={(e) => setType(e.target.value)}>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label>
        Primary value
        <input
          type="number"
          min="0"
          value={a}
          onChange={(e) => setA(Number(e.target.value))}
        />
      </label>
      <label>
        Width / rate / waste %
        <input
          type="number"
          min="0"
          value={b}
          onChange={(e) => setB(Number(e.target.value))}
        />
      </label>
      <output>{result.toFixed(2)}</output>
      <small>
        Inputs use feet, inches, square feet, hours, or percent as labeled by
        the selected trade formula. The calculation library preserves each
        formula separately.
      </small>
    </div>
  );
}

export function TakeoffPage() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [points, setPoints] = useState(0),
    [history, setHistory] = useState<number[]>([]);
  const add = () => {
    setHistory([...history, points]);
    setPoints(points + 1);
  };
  const undo = () => {
    if (history.length) {
      setPoints(history.at(-1)!);
      setHistory(history.slice(0, -1));
    }
  };
  return (
    <PublicPage
      eyebrow="Takeoff"
      title={
        es
          ? "Mide planes. Confirma cantidades. Prepara el trabajo."
          : "Measure plans. Confirm quantities. Prepare the work."
      }
      body={
        es
          ? "Esta demostración básica permite contar y deshacer en el navegador. La medición calibrada de PDF, persistencia, exportación y conversión a cotización requieren la implementación de producción y confirmación humana."
          : "This basic browser demonstration supports count and undo. Calibrated PDF measurement, persistence, export, and estimate conversion require the production implementation and human confirmation."
      }
    >
      <div className="takeoff-workspace">
        <aside>
          <button className="active">
            <Ruler />
            Linear
          </button>
          <button>
            <LayoutDashboard />
            Area
          </button>
          <button onClick={add}>
            <Plus />
            Count
          </button>
          <button onClick={undo} disabled={!history.length}>
            <RotateCcw />
            Undo
          </button>
        </aside>
        <div
          className="plan-canvas"
          onClick={add}
          role="button"
          tabIndex={0}
          aria-label="Demonstration plan canvas"
        >
          <span className="demo-label">
            DEMONSTRATION PLAN · SCALE 1/4&quot; = 1&apos;
          </span>
          <div className="plan-room">
            KITCHEN{" "}
            {Array.from({ length: points }).map((_, i) => (
              <i
                key={i}
                style={{
                  left: `${20 + ((i * 13) % 65)}%`,
                  top: `${25 + ((i * 17) % 55)}%`,
                }}
              >
                {i + 1}
              </i>
            ))}
          </div>
        </div>
        <section>
          <b>Quantity summary</b>
          <div>
            <span>Count</span>
            <strong>{points}</strong>
          </div>
          <button className="button" disabled={!points}>
            Confirm quantities
          </button>
          <small>
            Human confirmation is required before estimate conversion.
          </small>
        </section>
      </div>
    </PublicPage>
  );
}

export function BrandingPage() {
  const { locale } = useLocale();
  const es = locale === "es";
  const [direction, setDirection] = useState(0);
  const directions = ["Precision", "Craft", "Editorial", "Field"];
  return (
    <PublicPage
      eyebrow={es ? "Marca para contratistas" : "Contractor branding"}
      title={
        es
          ? "Una identidad conectada a tu sistema de reservas."
          : "An identity connected to your booking system."
      }
      body={
        es
          ? "Solicita logos, materiales impresos, vehículos, uniformes y plantillas sin diseños terminados falsos."
          : "Request logos, print, vehicle, uniform, and social materials without fake finished designs."
      }
    >
      <div className="branding-builder">
        <div className="direction-picker">
          {directions.map((item, index) => (
            <button
              className={direction === index ? "active" : ""}
              onClick={() => setDirection(index)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <div className={`business-card-preview direction-${direction}`}>
          <small>YOUR COMPANY</small>
          <h2>Built with care.</h2>
          <p>Licensed contractor · Service area</p>
          <span>BOOK AN ESTIMATE ↗</span>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <label>
            Business name
            <input required />
          </label>
          <label>
            Color preference
            <input type="color" defaultValue="#20c982" />
          </label>
          <label>
            Existing logo
            <input type="file" accept="image/*,.pdf" />
          </label>
          <button className="button">Save request draft</button>
          <small>
            Production submission requires a configured account and storage
            connection.
          </small>
        </form>
      </div>
      <BookingLink
        ariaLabel={es ? "Consulta de diseño" : "Design consultation"}
      >
        {es ? "Consulta de diseño" : "Design consultation"}
      </BookingLink>
    </PublicPage>
  );
}

export function MarketplacePage() {
  const { locale } = useLocale();
  const es = locale === "es";
  return (
    <PublicPage
      eyebrow="Marketplace"
      title={
        es
          ? "Agrega solo lo que tu operación necesita."
          : "Add only what your operation needs."
      }
      body={
        es
          ? "Los precios se muestran únicamente cuando están configurados. Los demás módulos abren una consulta."
          : "Prices appear only when configured. Every unpriced module opens a consultation."
      }
    >
      <div className="catalog-grid">
        {catalog.map((item, index) => (
          <article key={item}>
            <span>0{index + 1}</span>
            <h3>{item}</h3>
            <p>
              {es
                ? "Descripción y aprovisionamiento configurables por el administrador."
                : "Administrator-configurable description and provisioning."}
            </p>
            <b>{es ? "Cotización personalizada" : "Custom quote"}</b>
            <BookingLink
              ariaLabel={`${es ? "Solicitar cotización" : "Request a quote"}: ${item}`}
            >
              {es ? "Solicitar cotización" : "Request a quote"}
            </BookingLink>
          </article>
        ))}
      </div>
    </PublicPage>
  );
}
function IntegrationTruth({ es }: { es: boolean }) {
  return (
    <div className="integration-truth">
      <ShieldCheck />
      <div>
        <b>{es ? "Integraciones honestas" : "Truthful integrations"}</b>
        <p>
          {es
            ? "Sin OAuth, calendario, telefonía o clave de IA, la interfaz muestra el modo de reglas o una acción para conectar; nunca simula éxito externo."
            : "Without OAuth, calendar, telephony, or an AI key, the interface shows rule-based mode or a connect action; it never simulates external success."}
        </p>
      </div>
    </div>
  );
}
function PublicPage({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <main className="platform-page">
      <section className="platform-hero section-shell">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{body}</p>
      </section>
      <section className="platform-content section-shell">{children}</section>
    </main>
  );
}
