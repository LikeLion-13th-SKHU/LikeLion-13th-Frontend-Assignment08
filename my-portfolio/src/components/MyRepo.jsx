import { useEffect, useState } from "react";
import { Octokit } from "octokit";
import "../styles/PageStyle.css";

export default function MyRepo() {
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function getRepos() {
    try {
      const octokit = new Octokit();
      const res = await octokit.request("GET /users/{username}/repos", {
        username: "jahn1899",
        sort: "updated",
        per_page: 8,
      });
      // 최신순 정렬
      const sorted = [...res.data].sort(
        (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
      );
      setRepos(sorted);
    } catch (e) {
      setError(e?.message || "레포 불러오기 실패");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getRepos();
  }, []);

  return (
    <div className="section">
      <div className="repoBox">
        <h2 className="title">최근 업로드한 Repository</h2>

        {loading && <p>불러오는 중…</p>}
        {error && <p className="error">⚠ {error}</p>}

        <div className="repos">
          {repos.map((repo) => (
            <div className="repo" key={repo.id}>
              <a className="repoTitle" href={repo.html_url} target="_blank" rel="noreferrer">
                {repo.full_name}
              </a>

              <div className="description">
                프로젝트 설명 : {repo.description || "—"}
              </div>

              {repo.homepage && (
                <div className="deployment">
                  배포 url :{" "}
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noreferrer"
                    className="deploymentUrl"
                  >
                    {repo.homepage}
                  </a>
                </div>
              )}

              <div className="language">사용한 언어 : {repo.language || "—"}</div>
              <div className="pushed">
                최근 커밋한 날짜 :{" "}
                {new Date(repo.pushed_at).toLocaleDateString("en-CA", {
                  timeZone: "Asia/Seoul",
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

