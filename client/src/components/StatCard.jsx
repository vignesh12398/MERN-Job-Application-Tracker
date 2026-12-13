
function StatCard({ title, value, subtitle }) {
    return (
        <div className="stat-card">
            <div className="stat-card-info">
                <p className="stat-card-title">{title}</p>
                <h2>{value}</h2>
                <span>{subtitle}</span>
            </div>
        </div>
    );
}

export default StatCard;
