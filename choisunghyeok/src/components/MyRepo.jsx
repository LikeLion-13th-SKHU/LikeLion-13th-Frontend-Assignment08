import { useState, useEffect } from "react";
import { Octokit } from "octokit";
import "/src/styles/PageStyle.css";

export default function MyRepo() {
    const [myRepos, setMyRepos] = useState([]);
    const [error, setError] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [sortOrder, setSortOrder] = useState('latest');

    async function getRepos() {
        try {
            const octokit = new Octokit();
            const res = await octokit.request("GET /users/{username}/repos", {
                username: "choisunghyeok38",
                sort: "updated",
                per_page: 20,
            });
            console.log(res.data);
            setMyRepos(res.data);
        } catch (e) {
            setError(e);
            setErrorMessage(error);
            console.log(errorMessage)
        }
    }

    useEffect(() => {
        getRepos();
    }, []);

    const handleSortChange = (e) => {
        setSortOrder(e.target.value);
    };

    const sortedRepos = [...myRepos].sort((a,b) => {
        if (sortOrder === "latest") return new Date(b.pushed_at) - new Date(a.pushed_at);
        return new Date(a.pushed_at) - new Date(b.pushed_at);
    });

    return (
        <div className="section">
            <div className="repoBox">
                <h2 className="title">My Repository</h2>
                <div className="sortDropdown">
                    <label htmlFor="sort">정렬: </label>
                    <select id="sort" value={sortOrder} onChange={handleSortChange}>
                        <option value="latest">최신순</option>
                        <option value="oldest">오래된 순</option>
                    </select>
                </div>

                <div className="repos">
                    {sortedRepos.map((repo) => (
                        <div className="repo" key={repo.id}>
                            <a  className="repoTitle" href="{repo.html_url" target="_blank">
                                {repo.full_name}
                            </a>
                            <div className="description">
                                프로젝트 설명 : {repo.description}
                            </div>
                            {repo.homepage && (
                                <div className="deployment">
                                    배포 url: {""}
                                    <a href={repo.homepage}
                                    target="_blank"
                                    className="deploymentUrl">
                                        {repo.homepage}
                                    </a>
                                </div>

                            )}
                            <div className="language">사용 언어: {repo.language}</div>
                            <div className="pushed">
                                최근 커밋한 날짜 :{""}
                                {new Date(repo.pushed_at).toLocaleDateString("en-CA", {
                                    timeZone: `Asia/seoul`,
                                })}
                            </div>
                        </div>

                    ))}
                </div>
            </div>
        </div>
    );
}

