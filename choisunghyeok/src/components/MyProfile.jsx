import { useState, useEffect } from "react";
import {Octokit} from "octokit";
import "/src/styles/PageStyle.css";
import CSS from "/src/assets/icon_css.svg";
import Figma from "/src/assets/icon_figma.svg";
import Html from "/src/assets/icon_html.svg";
import Reacting from "/src/assets/icon_react.svg";
import JavaScriptImg from "/src/assets/icon_javascript.svg";

export default function MyProfile() {
    const [profile, setProfile] = useState({});
    const [error, setError] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    async function getProfile() {
        try {
            const octokit = new Octokit();
            const res = await octokit.request("GET /users/{username}", {
                username: "choisunghyeok38",
            });
            console.log(res.data);
            setProfile(res.data);
        } catch (e) {
            setError(e);
            setErrorMessage(error);
            console.log(errorMessage)
        }
    }

    useEffect(() => {
        getProfile();
    },[]);

    return (
        <div className="profileSection">
            <h1 className="profileTitle">프론트엔드 개발자 최성혁 입니다.</h1>
            <div className="profile">
            <img className="profileImg"
            src={profile.avatar_url}
            alt={`${profile.name} Github Avatar`} />
             <div className="introduce">
                <div>{profile.name}</div>
                <div>About Me</div>
                <div>최성혁</div>
                <div>생년월일 - 2006.03.08</div>
                <div>전공 - 소프트웨어융합학부</div> <br />
                <a className="githubUrl" href={profile.html_url} target="_blank">Github</a>
             </div>
            </div>
            <div className="skill">
                <h3>Skill & Tools</h3>
                <img className="icons" src={CSS} alt="css" />
                <img className="icons" src={Html} alt="html" />
                <img className="icons" src={JavaScriptImg} alt="javascript" />
                <img className="icons" src={Reacting} alt="react" />
                <img className="icons" src={Figma} alt="figma" />
            </div>
        </div>
    );
}