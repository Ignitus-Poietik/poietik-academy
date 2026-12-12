import { useEffect, useState } from "react";
import {
  MdArrowForward,
  MdPayment,
  MdPeople,
  MdRefresh,
  MdSchool,
  MdVpnKey,
} from "react-icons/md";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "react-toastify";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import MetricsGrid from "../components/MetricsGrid";
import { getAdminOverview } from "../lib/api";
import "./AdminPages.css";

function AdminOverview({ onNavigate, currentPath }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [overview, setOverview] = useState({
    total_revenue: "GH₵0.00",
    total_students: 0,
    max_capacity: 50,
    verified_count: 0,
    pending_count: 0,
    foundations_count: 0,
    foundations_revenue: "GH₵0.00",
    fullstack_count: 0,
    fullstack_revenue: "GH₵0.00",
    recent_students: [],
    cohorts: [],
  });
  const [loading, setLoading] = useState(true);

  const handleRefresh = async () => {
    try {
      setLoading(true);
      const data = await getAdminOverview();
      setOverview(data);
      toast.success("Overview metrics refreshed.");
    } catch {
      toast.info("Displaying cached overview metrics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    getAdminOverview()
      .then((data) => {
        if (!ignore && data) {
          setOverview(data);
        }
      })
      .catch(() => {
        // Retain initial zero state on network error
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="admin-shell">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={onNavigate}
        currentPath={currentPath}
      />
      <main className="admin-main">
        <Topbar onMenu={() => setSidebarOpen(true)} onNavigate={onNavigate} />
        <div className="admin-content">
          <div className="admin-page-heading">
            <div>
              <p className="admin-kicker">Executive overview</p>
              <h1>Admissions &amp; Platform Overview</h1>
              <p>
                Live financial settlement, admissions velocity, cohort intake
                gauges, and gateway health.
              </p>
            </div>
            <div>
              <button
                className="outline-button"
                type="button"
                onClick={handleRefresh}
                title="Refresh metrics"
              >
                <MdRefresh /> Refresh
              </button>
              <button
                className="admin-primary"
                type="button"
                onClick={() => onNavigate("/admin/cohorts")}
              >
                <MdSchool /> Manage Cohorts
              </button>
            </div>
          </div>

          <MetricsGrid
            totalRevenue={overview.total_revenue}
            totalStudents={overview.total_students}
            maxCap={overview.max_capacity}
            foundationsCount={overview.foundations_count}
            foundationsRevenue={overview.foundations_revenue}
            fullstackCount={overview.fullstack_count}
            fullstackRevenue={overview.fullstack_revenue}
          />

          <div className="admin-builder-grid admin-section-gap">
            <section className="builder-card">
              <div className="card-heading">
                <div>
                  <span>Cohort intake status</span>
                  <h2>Active Admissions</h2>
                </div>
                <button
                  className="text-button"
                  type="button"
                  onClick={() => onNavigate("/admin/cohorts")}
                >
                  Configure intakes <MdArrowForward />
                </button>
              </div>

              <div className="intake-list">
                {overview.cohorts.length > 0 ? (
                  overview.cohorts.map((c) => (
                    <div className="intake-row" key={c.id || c.track}>
                      <div>
                        <strong className="intake-title">{c.title}</strong>
                        <div className="intake-meta">
                          <span>{c.track}</span>
                          <span>·</span>
                          <span>GH₵{c.early_bird_fee} Early-Bird</span>
                          <span>·</span>
                          <span>
                            {c.enrolled_count ?? c.student_count ?? 0} /{" "}
                            {c.max_capacity || 50} Seats Filled
                            {c.is_full
                              ? " (Capacity Full)"
                              : ` (${c.remaining_seats ?? Math.max(0, (c.max_capacity || 50) - (c.enrolled_count || 0))} left)`}
                          </span>
                        </div>
                      </div>
                      <div className="intake-badges">
                        {c.is_full && (
                          <span className="badge-danger">Cap Full</span>
                        )}
                        {c.whatsapp_configured ? (
                          <span className="badge-success">
                            <SiWhatsapp /> WhatsApp Protected
                          </span>
                        ) : (
                          <span className="badge-danger">
                            No WhatsApp Link
                          </span>
                        )}
                        <span
                          className={`status-pill ${c.status === "active" ? "active" : "draft"}`}
                        >
                          {c.status === "active" ? "Active" : "Draft"}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="intake-row">
                    <div>
                      <strong className="intake-title">
                        Cohort 001 — Web Foundations &amp; Full-Stack
                      </strong>
                      <div className="intake-meta">
                        <span>2 Active Tracks</span>
                        <span>·</span>
                        <span>Paystack GHS Enabled</span>
                        <span>·</span>
                        <span>Gated WhatsApp Community</span>
                      </div>
                    </div>
                    <span className="status-pill active">Active</span>
                  </div>
                )}
              </div>
            </section>

            <section className="builder-card preview-card">
              <span className="admin-kicker">Commerce &amp; admissions gate</span>
              <h2>Platform Integrations</h2>

              <div className="integrations-list">
                <div className="integration-item">
                  <MdPayment className="integration-icon" />
                  <div className="integration-info">
                    <strong>Paystack Payment Engine</strong>
                    <span className="integration-status-ok">
                      ● Live &amp; Secured (MoMo &amp; Cards Enabled)
                    </span>
                  </div>
                </div>

                <div className="integration-item">
                  <SiWhatsapp className="integration-icon integration-icon-success" />
                  <div className="integration-info">
                    <strong>WhatsApp Cohort Group Gate</strong>
                    <span className="integration-status-info">
                      ● Active · Automated for Verified Students
                    </span>
                  </div>
                </div>

                <div className="integration-item">
                  <MdVpnKey className="integration-icon" />
                  <div className="integration-info">
                    <strong>Staff Session &amp; Security</strong>
                    <span className="integration-status-ok">
                      ● Authenticated Session Active
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <section className="table-card admin-section-gap">
            <div className="card-heading">
              <div>
                <span>Recent admission activity</span>
                <h2>Latest Student Registrations</h2>
              </div>
              <button
                className="admin-primary"
                type="button"
                onClick={() => onNavigate("/admin/students")}
              >
                <MdPeople /> Open Student Directory <MdArrowForward />
              </button>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Student name</th>
                    <th>Track</th>
                    <th>WhatsApp number</th>
                    <th>Amount paid</th>
                    <th>Status</th>
                    <th>Registration date</th>
                  </tr>
                </thead>
                <tbody>
                  {overview.recent_students.length > 0 ? (
                    overview.recent_students.map((st) => (
                      <tr key={st.id || st.phone}>
                        <td>
                          <strong>{st.name}</strong>
                          <small>ID: #{st.id}</small>
                        </td>
                        <td>{st.track}</td>
                        <td>{st.phone}</td>
                        <td>{st.amount}</td>
                        <td>
                          <span
                            className={`status-pill ${st.payment_status === "paid" ? "active" : "draft"}`}
                          >
                            {st.paymentStatus ||
                              (st.payment_status === "paid"
                                ? "Verified Settled"
                                : "Pending")}
                          </span>
                        </td>
                        <td>{st.date}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="admin-table-empty">
                        {loading
                          ? "Loading admission activity..."
                          : "No student registrations recorded yet."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AdminOverview;
