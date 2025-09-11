import MyProfile from "../components/MyProfile";
import "../styles/PageStyle.css";
import MyRepo from "../components/MyRepo";
import PRStats from "../components/PRStats";

export default function PortfolioPage() {
    return (
        <>
            <nav className="nav">
                <a href="#profile">Profile</a>
                <a href="#repo">Repository</a>
                <a href="#prstats">PR Stats</a>
            </nav>
            <div>
                <section id="profile">
                    <MyProfile />
                </section>
                <section id="repo">
                    <MyRepo />
                </section>
                <section id="prstats">
                    <PRStats />
                </section>
            </div>
        </>
    );
}
