import {
  MdAccountBalanceWallet,
  MdCheckCircle,
  MdGroup,
  MdLayers,
  MdTrendingUp,
} from "react-icons/md";
import "./MetricsGrid.css";

function MetricCard({
  className = "",
  label,
  value,
  detail,
  icon: Icon,
  children,
}) {
  return (
    <article className={`metric-card ${className}`}>
      <div>
        <span className="metric-label">{label}</span>
        <strong>
          {value} {detail ? <small>{detail}</small> : null}
        </strong>
      </div>
      <Icon className="metric-icon" />
      {children}
    </article>
  );
}

function MetricsGrid({
  totalRevenue = "GH₵0.00",
  totalStudents = 0,
  maxCap = 50,
  foundationsCount = 0,
  foundationsRevenue = "GH₵0.00",
  fullstackCount = 0,
  fullstackRevenue = "GH₵0.00",
}) {
  const capacityPercent = Math.min(
    100,
    Math.round((totalStudents / (maxCap || 50)) * 100),
  );
  const foundationsPercent = totalStudents
    ? Math.round((foundationsCount / totalStudents) * 100)
    : 0;
  const fullstackPercent = totalStudents
    ? Math.round((fullstackCount / totalStudents) * 100)
    : 0;

  return (
    <section className="metric-grid" aria-label="Cohort metrics">
      <MetricCard
        className="revenue"
        label="Total revenue collected"
        value={totalRevenue}
        icon={MdAccountBalanceWallet}
      >
        <div className="metric-note">
          <MdTrendingUp /> Live settlement{" "}
          <span>
            <MdCheckCircle /> Verified
          </span>
        </div>
      </MetricCard>
      <MetricCard
        label="Total students enrolled"
        value={totalStudents}
        detail={`/ ${maxCap} max cap`}
        icon={MdGroup}
      >
        <div className="progress-row">
          <span>Capacity filled</span>
          <strong>{capacityPercent}%</strong>
        </div>
        <progress
          className="capacity-progress"
          max={100}
          value={capacityPercent}
          aria-label="Cohort capacity filled"
        />
      </MetricCard>
      <MetricCard
        className="metric-track-card foundations"
        label="Foundations track"
        value={foundationsCount}
        detail="Students"
        icon={MdLayers}
      >
        <div className="track-meta">
          <strong>{foundationsRevenue}</strong>
          <span>{foundationsPercent}% of cohort</span>
        </div>
      </MetricCard>
      <MetricCard
        className="metric-track-card fullstack"
        label="Full-Stack track"
        value={fullstackCount}
        detail="Students"
        icon={MdLayers}
      >
        <div className="track-meta">
          <strong>{fullstackRevenue}</strong>
          <span>{fullstackPercent}% of cohort</span>
        </div>
      </MetricCard>
    </section>
  );
}

export default MetricsGrid;
