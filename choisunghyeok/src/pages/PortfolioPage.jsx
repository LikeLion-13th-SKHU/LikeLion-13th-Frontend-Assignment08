import MyProfile from "../components/MyProfile";
import MyRepo from "../components/MyRepo";
import Career from "../components/Career";
import "/src/styles/PageStyle.css";

export default function PortfolioPage() {
    return (
        <>
            <nav className="nav">
                <a href="#profile">Profile</a>
                <a href="#repo">Repository</a>
                <a href="#career">Career</a>
            </nav>
            <div>
                <section id="profile">
                    <MyProfile/>
                </section>
                <section id="repo">
                    <MyRepo/>
                </section>
                <section id="career">
                     <Career/>
                </section>
            </div>
        </>
    );
}