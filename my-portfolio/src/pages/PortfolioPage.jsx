import MyProfile from "../components/MyProfile";
import MyRepo from "../components/MyRepo";
import Career from "../components/Career";
import "../styles/PageStyle.css";

export default function PortfolioPage() {
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* 원페이지 내 네비게이션(버튼) */}
      <div className="onepage-nav">
        <button className="btn" onClick={() => go("about")}>About</button>
        <button className="btn" onClick={() => go("projects")}>Projects</button>
        <button className="btn" onClick={() => go("career")}>Career</button>
      </div>

      {/* 스크롤 스냅 컨테이너 */}
      <div className="onepage">
        <section id="about" className="pane">
          <h1 className="accent-title">소개 (About)</h1>
          <p className="muted">GitHub API(Octokit) + useState/useEffect 사용</p>
          <MyProfile />
        </section>

        <section id="projects" className="pane" style={{ scrollMarginTop: 80 }}>
          <h1 className="accent-title">프로젝트 (Projects)</h1>
          <MyRepo />
        </section>

        <section id="career" className="pane" style={{ scrollMarginTop: 80 }}>
          <h1 className="accent-title">커리어 (Career)</h1>
          <Career />
        </section>
      </div>
    </>
  );
}

