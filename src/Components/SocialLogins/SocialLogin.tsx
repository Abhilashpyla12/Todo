import Button from "./Button";

import "./SocialLogin.css";

import {FcGoogle} from "react-icons/fc";
import {FaFacebookF} from "react-icons/fa";

function SocialLogin() {
  return (
    <>
      <div>
        <div className="Social-login">
          <div className="Facebook">
            <Button
              buttonName="Login with Facebook"
              icon={FaFacebookF}
              style={{borderRadius: 10}}
            />
          </div>
          <div className="Google">
            <div className="g-icon"></div>
            <Button
              buttonName="Login with Google"
              icon={FcGoogle}
              style={{
                borderRadius: 10,
                backgroundColor: "#ffffffe1",
                color: "#00000099",
                border: "1px solid #00000066",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default SocialLogin;
