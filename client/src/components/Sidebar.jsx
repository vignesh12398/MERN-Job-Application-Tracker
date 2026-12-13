
function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <h2>TrackFlow</h2>
                <p>Career Dashboard</p>
            </div>

            <nav className="sidebar-nav">
                <a href="#dashboard" className="active">
                    Dashboard
                </a>
                <a href="#applications">
                    Applications
                </a>
                <a href="#analytics">
                    Analytics
                </a>
            </nav>

            <div className="sidebar-footer">
                <p>Stay focused.</p>
                <span>Your next opportunity awaits.</span>
            </div>
        </aside>
    );
}

export default Sidebar;
