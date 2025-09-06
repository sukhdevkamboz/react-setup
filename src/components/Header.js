import React from "react";
import { Helmet } from "react-helmet";

function Header() {
  return (
    <>
      <Helmet>
        <html lang="en" />
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Personal Shape - Creative Designer</title>
        <link href="templatemo-personal-style.css" rel="stylesheet" />
      </Helmet>
    </>
  );
}

export default Header;
