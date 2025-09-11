import { useState, useEffect } from "react";
import { Octokit } from "octokit";
import "/src/styles/PageStyle.css";
import CSS from "/src/assets/icon_css.svg";
import Figma from "/src/assets/icon_figma.svg";
import Html from "/src/assets/icon_html.svg";
import ReactImg from "/src/assets/icon_react.svg";
import JavaScriptImg from "/src/assets/icon_javascript.svg";

export default function MyProfile() {
    const [profile, setProfile] = useState({});
    
    async function getProfile() {
        try {
            const octokit = new Octokit();
            const res = await octokit.request('GET /users/{username}', {
                username: 'seongjunpark1',
            });
            console.log(res.data);
            setProfile(res.data);
        } catch (e) {
            console.log(e.message);
        }
    }

    useEffect(() => {
        getProfile();
    },[]);

    return (
        <div className="profileSection">
            <h2 className="profileTitle">프론트엔드 개발자 박성준 입니다.</h2>
            <div className="profile">
                {profile.avatar_url ? (
                    <img className="profileImg"
                    src={profile.avatar_url}
                    alt={`${profile.name || '박성준'} Github Avatar`} 
                    />
                ) : (
                    <div className="profileImg placeholder">로딩 중...</div>
                )}
                <div className="introduce">
                    <div>{profile.name || '박성준'}</div>
                    <div>2003.03.11</div>
                    <div>소프트웨어융합학부, 디지털콘텐츠학부 복수전공</div>
                    <a className="githubUrl" href={profile.html_url || '#'} target="_blank">
                        Github
                    </a>
                </div>
            </div>
            <div className="skill">
                <h3>Skill & Tools</h3>
                <img className="icons" src={CSS} alt="css" />
                <img className="icons" src={Html} alt="html" />
                <img className="icons" src={JavaScriptImg} alt="javascript" />
                <img className="icons" src={ReactImg} alt="react" />
                <img className="icons" src={Figma} alt="figma" />
            </div>
        </div>
    );
}