import "../styles/PageStyle.css";

const ITEMS = [
  {
    id: 1,
    period: "2025.03 - 현재",
    title: "멋쟁이사자처럼 프론트엔드 파트 아기사자",
    desc: "React, 깃허브 API 연동, Vite 기반 개발환경, GPT 잘 사용해짐.",
    tags: ["React", "Vite", "GitHubI"],
  },
  {
    id: 2,
    period: "2024.01.07 - 현재",
    title: "대한민국 최대 규모 바르셀로나 팬 인스타그램 운영중",
    desc: "유명 업체와의 광고 협업, 미리캔버스 매우 잘다룸",
    tags: ["미리캔버스", "유튜브", "인스타그램"],
  },
];

export default function Career({ items = ITEMS }) {
  return (
    <div className="career">
      <ul className="timeline">
        {items.map((c) => (
          <li key={c.id} className="timeline-item card">
            <div className="timeline-period">{c.period}</div>
            <div className="timeline-title">{c.title}</div>
            <div className="timeline-desc">{c.desc}</div>
            {c.tags?.length > 0 && (
              <div className="chips">
                {c.tags.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

