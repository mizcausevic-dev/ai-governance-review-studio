import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { evaluationTrend, incidents, modelReleases, reviewQueue, reviewStages, signalCards } from "./data";

const badgeClass = (status: string) => `metric-card__badge metric-card__badge--${status}`;
const incidentClass = (severity: string) => `incident__badge incident__badge--${severity.toLowerCase()}`;
const pieColors = ["#7dd3fc", "#c084fc", "#f59e0b", "#34d399"];

export default function App() {
  return (
    <div className="shell">
      <header className="hero">
        <div className="hero__copy">
          <p className="eyebrow">AI Governance Review Studio</p>
          <h1>Review model releases, policy risk, and evaluation drift like a real approval board.</h1>
          <p>
            A recruiter-ready control plane for policy-sensitive AI workflows: release gates,
            red-team findings, approval queues, evaluation trends, and executive governance posture.
          </p>
          <div className="hero__chips">
            <span>Release gates</span>
            <span>Policy review</span>
            <span>Drift signals</span>
            <span>Red-team findings</span>
          </div>
        </div>

        <aside className="hero__panel">
          <span className="hero__tag">Governance posture</span>
          <strong>Contained, but Tier 1 workflows need sign-off this week.</strong>
          <p>
            Legal and policy review is the busiest lane, while customer-facing releases are still
            carrying concentrated risk in board-summary and partner-response workflows.
          </p>
        </aside>
      </header>

      <section className="metric-grid">
        {signalCards.map((card) => (
          <article key={card.label} className="metric-card">
            <div className="metric-card__header">
              <span>{card.label}</span>
              <span className={badgeClass(card.status)}>{card.status}</span>
            </div>
            <strong>{card.value}</strong>
            <p>{card.note}</p>
          </article>
        ))}
      </section>

      <section className="layout">
        <article className="panel panel--wide">
          <div className="panel__header">
            <div>
              <p className="eyebrow">Evaluation and policy trend</p>
              <h2>Quality is climbing while policy pass rate improves and drift risk falls.</h2>
            </div>
          </div>

          <div className="chart-stack">
            <div className="chart-card">
              <h3>Quality and policy pass rate</h3>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={evaluationTrend}>
                  <defs>
                    <linearGradient id="qualityFillGov" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7dd3fc" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#7dd3fc" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(148,163,184,0.14)" vertical={false} />
                  <XAxis dataKey="period" stroke="#8ea4c5" />
                  <YAxis stroke="#8ea4c5" />
                  <Tooltip />
                  <Legend />
                  <Area dataKey="quality" stroke="#7dd3fc" fill="url(#qualityFillGov)" strokeWidth={3} />
                  <Bar dataKey="policyPass" fill="#c084fc" radius={[8, 8, 0, 0]} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <h3>Review-stage pressure</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={reviewStages} dataKey="count" nameKey="stage" innerRadius={65} outerRadius={105}>
                    {reviewStages.map((stage, index) => (
                      <Cell key={stage.stage} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <ul className="legend-list">
                {reviewStages.map((stage) => (
                  <li key={stage.stage}>
                    <span>{stage.stage}</span>
                    <strong>{stage.slaBreachRisk} risk</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        <article className="panel">
          <div className="panel__header">
            <div>
              <p className="eyebrow">Release queue</p>
              <h2>What still needs human approval.</h2>
            </div>
          </div>
          <div className="queue-list">
            {reviewQueue.map((item) => (
              <div key={item.title} className="queue-item">
                <div className="queue-item__top">
                  <strong>{item.title}</strong>
                  <span>{item.releaseTier}</span>
                </div>
                <p>{item.status}</p>
                <small>{item.owner} · Due {item.due}</small>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="layout">
        <article className="panel">
          <div className="panel__header">
            <div>
              <p className="eyebrow">Model release matrix</p>
              <h2>Routing, fallback, and approval logic in one table.</h2>
            </div>
          </div>
          <div className="table-shell">
            <table>
              <thead>
                <tr>
                  <th>Workflow</th>
                  <th>Model</th>
                  <th>Approval</th>
                  <th>Risk band</th>
                  <th>Fallback</th>
                </tr>
              </thead>
              <tbody>
                {modelReleases.map((row) => (
                  <tr key={row.workflow}>
                    <td>{row.workflow}</td>
                    <td>{row.model}</td>
                    <td>{row.approval}</td>
                    <td>{row.riskBand}</td>
                    <td>{row.fallback}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="panel">
          <div className="panel__header">
            <div>
              <p className="eyebrow">Open findings</p>
              <h2>Red-team and policy issues</h2>
            </div>
          </div>
          <div className="incident-list">
            {incidents.map((incident) => (
              <div key={incident.title} className="incident">
                <div className="incident__top">
                  <strong>{incident.title}</strong>
                  <span className={incidentClass(incident.severity)}>{incident.severity}</span>
                </div>
                <p>{incident.area}</p>
                <small>{incident.action}</small>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel">
        <div className="panel__header">
          <div>
            <p className="eyebrow">Drift and release readiness</p>
            <h2>Governance teams need to see where review volume and drift signals are diverging.</h2>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={evaluationTrend}>
            <CartesianGrid stroke="rgba(148,163,184,0.14)" vertical={false} />
            <XAxis dataKey="period" stroke="#8ea4c5" />
            <YAxis stroke="#8ea4c5" />
            <Tooltip />
            <Legend />
            <Bar dataKey="driftRisk" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            <Bar dataKey="policyPass" fill="#34d399" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </section>
    </div>
  );
}
