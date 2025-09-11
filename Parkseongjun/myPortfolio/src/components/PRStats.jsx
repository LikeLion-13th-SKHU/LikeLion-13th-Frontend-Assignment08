import { useState, useEffect } from "react";
import { Octokit } from "octokit";

export default function PRStats() {
    const [prStats, setPrStats] = useState({
        totalPRs: 0,
        openPRs: 0,
        closedPRs: 0,
        mergedPRs: 0,
        recentPRs: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPRStats() {
            try {
                const octokit = new Octokit();
                
                const reposResponse = await octokit.request('GET /users/{username}/repos', {
                    username: 'seongjunpark1',
                    per_page: 100
                });

                let totalPRs = 0;
                let openPRs = 0;
                let closedPRs = 0;
                let mergedPRs = 0;
                const allPRs = [];

                for (const repo of reposResponse.data) {
                    try {
                        const prsResponse = await octokit.request('GET /repos/{owner}/{repo}/pulls', {
                            owner: 'seongjunpark1',
                            repo: repo.name,
                            state: 'all',
                            per_page: 100
                        });

                        const prs = prsResponse.data;
                        totalPRs += prs.length;
                        
                        prs.forEach(pr => {
                            if (pr.state === 'open') {
                                openPRs++;
                            } else if (pr.state === 'closed') {
                                closedPRs++;
                                if (pr.merged_at) {
                                    mergedPRs++;
                                }
                            }
                            
                            allPRs.push({
                                title: pr.title,
                                state: pr.state,
                                merged: !!pr.merged_at,
                                created_at: pr.created_at,
                                updated_at: pr.updated_at,
                                repo: repo.name,
                                url: pr.html_url
                            });
                        });
                    } catch (repoError) {
                    }
                }

                // 최근 PR 5개 정렬
                const recentPRs = allPRs
                    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
                    .slice(0, 5);

                setPrStats({
                    totalPRs,
                    openPRs,
                    closedPRs,
                    mergedPRs,
                    recentPRs
                });
                setLoading(false);
            } catch (error) {
                setLoading(false);
            }
        }

        fetchPRStats();
    }, []);

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('ko-KR');
    };


    const getStateText = (state, merged) => {
        if (state === 'open') return 'Open';
        if (merged) return 'Merged';
        return 'Closed';
    };

    if (loading) {
        return (
            <div className="prStatsSection">
                <h3 className="sectionTitle">Pull Request 통계</h3>
                <div className="loading">PR 통계를 불러오는 중입니다</div>
            </div>
        );
    }

    return (
        <div className="prStatsSection">
            <h3 className="sectionTitle">Pull Request 통계</h3>
            
            <div className="prStatsGrid">
                <div className="statCard">
                    <div className="statNumber">{prStats.totalPRs}</div>
                    <div className="statLabel">총 PR</div>
                </div>
                <div className="statCard">
                    <div className="statNumber">{prStats.openPRs}</div>
                    <div className="statLabel">Open</div>
                </div>
                <div className="statCard">
                    <div className="statNumber">{prStats.mergedPRs}</div>
                    <div className="statLabel">Merged</div>
                </div>
                <div className="statCard">
                    <div className="statNumber">{prStats.closedPRs - prStats.mergedPRs}</div>
                    <div className="statLabel">Closed</div>
                </div>
            </div>

            <div className="recentPRs">
                <h4>최근 Pull Requests</h4>
                <div className="prList">
                    {prStats.recentPRs.map((pr, index) => (
                        <div key={index} className="prItem">
                            <div className="prHeader">
                                <a 
                                    href={pr.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="prTitle"
                                >
                                    {pr.title}
                                </a>
                                <span className={`prState ${pr.state} ${pr.merged ? 'merged' : ''}`}>
                                    {getStateText(pr.state, pr.merged)}
                                </span>
                            </div>
                            <div className="prMeta">
                                <span className="prRepo">{pr.repo}</span>
                                <span className="prDate">{formatDate(pr.updated_at)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
