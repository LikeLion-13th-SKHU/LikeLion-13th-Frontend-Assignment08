import { useEffect, useState } from "react";
import { Octokit } from "octokit";
import "../styles/PageStyle.css";

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function getProfile() {
    try {
      const octokit = new Octokit(); // 토큰 없이 호출(필요시 토큰 넣어도 됨)
      const res = await octokit.request("GET /users/{username}", {
        username: "jahn1899",
      });
      setProfile(res.data);
    } catch (e) {
      setError(e?.message || "프로필 불러오기 실패");
    } finally {
      setLoading(false);
    }
  }

  // 🔧 무한 호출 방지: 의존성 배열 추가
  useEffect(() => {
    getProfile();
  }, []);

  if (loading) return <div className="profileSection">불러오는 중…</div>;
  if (error) return <div className="profileSection error">⚠ {error}</div>;
  if (!profile) return null;

  return (
    <div className="profileSection">
      <h2 className="profileTitle">프론트엔드 개발자 김지안 입니다.</h2>
      <div className="profile">
        <img
          className="profileImg"
          src={profile.avatar_url}
          alt={`${profile.name || profile.login} Github Avatar`}
        />
        <div className="introduce">
          <div>{profile.name || profile.login}</div>
          <div>2006.9.16</div>
          <div>소프트웨어공학 전공</div>
          <a className="githubUrl" href={profile.html_url} target="_blank" rel="noreferrer">
            Github
          </a>
        </div>
      </div>
    </div>
  );
}

