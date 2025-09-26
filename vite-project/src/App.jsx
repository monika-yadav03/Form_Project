import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Signup from "./assets/components/signup";
import Loginform from "./assets/components/login";
import { useEffect } from "react";
import UserDetail from "./assets/components/userDetail";

const App = () => {
  const [logincheck, setLoginCheck] = useState(false);
  const [showUser, setshowUser] = useState(false);

  useEffect(() => {
    let userFound = JSON.stringify(localStorage.getItem("user"));
    if (userFound !== null) {
      setshowUser(true);
    }
    // console.log(userFound!)
  }, [logincheck]);

  return (
    <Container className="text-center mt-4">
      {logincheck ? (
        showUser ? (
          <UserDetail />
        ) : (
          <Loginform />
        )
      ) : (
        <Signup setLoginCheck={setLoginCheck} />
      )}
    </Container>
  );
};

export default App;
