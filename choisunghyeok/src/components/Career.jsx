import React, {useState} from "react";
import "/src/styles/Dropdown.css";

const careerData = [
     {
        year: "2025.03 ~ 현재",
        title: "성공회대 재학",
        description: "소프트웨어융합학부 재학",
    },
    {
        year: "2025.05",
        title: "멋사 아이디어톤 참가",
        description: "피그마 활용",
    },
    {
        year: "2025.08",
        title: "멋사 해커톤 참가",
        description: "프론트엔드 파트로 참여, 무박2일",
    },
    {
        year: "2025.03 ~ 현재",
        title: "멋쟁이사자처럼 동아리 활동",
        description: "프론트엔드 트랙 학습",
    },
    {
        year: "2025.09",
        title: "포트폴리오 웹사이트 제작",
        description: "React + Github API 활용, Octokit",
    },
    {
        year: "2025.09 ~ 현재",
        title: "멋사 스터디 참가",
        description: "주 1회 웹디자인 스터디, 피그마",
    },
];

export default function Career() {
    const [selected, setSelected] = useState(null);

    const toggleDetail = (index) => {
        setSelected(selected === index ? null : index);
    };

    return (
        <div style={{
            minHeight: "100vh",
            backgroundColor: "#f0f0f0",
            padding: "20px",
        }}
        >
            <h1>Career</h1> 
            <h2>눌러보세요</h2>
            <ul>
                {careerData.map((item, index) => (
                    <li
                        key={index}
                        style={{
                            border: "1px solid gray",
                            borderRadius: "8px",
                            padding: "10px",
                            marginBottom: "10px",
                            cursor: "pointer",
                            backgroundColor: "#f9f9f9",
                        }}
                        onClick={() => toggleDetail(index)}
                        >
                            <div>
                                <span style={{color: "gray"}}>{item.year}</span> | {" "}
                                <strong>{item.title}</strong>
                            </div>
                            {selected === index && (
                                <div style={{marginTop: "8px"}}>
                                    <p>{item.description}</p>
                                </div>
                            )}
                        </li>
                ))}
            </ul>
        </div>
    );
}