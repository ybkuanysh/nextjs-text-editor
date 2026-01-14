/** PersonalityOutput
 *
 * @version 1.0.0
 * @created - 2022.05.19
 * @author - Adombang Munang Mbomndih (Bomdi) <dzedock@gmail.com> (https://bomdisoft.com)
 *
 * Version History
 * ---------------
 * @version 1.0.1 - 2022.11.26 - Redefine types
 *
 */

//#region imports
import React, { JSX } from "react";
import parse from "html-react-parser";
import type { CSSProperties } from "react";
//#endregion

/**********************************************      GLOBALS      ******************************************/

const defaultStyle: { [key: string]: CSSProperties } = {
  container: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    width: "100%",
    minWidth: "280px",
    flexWrap: "wrap-reverse",
    border: "1px solid #eee",
    boxShadow:
      "0px 1px 3px 0px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 2px 1px -1px rgba(0,0,0,0.12)",
    borderRadius: "4px",
    cursor: "pointer",
  },
  textHolder: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    width: "80%",
    padding: "12px 20px",
  },
  name: {
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    margin: 0,
  },
  description: {
    textAlign: "left",
    lineHeight: "1.7",
    cursor: "pointer",
    fontWeight: 200,
    fontSize: "15px",
  },
  photo: {
    width: "15%",
    borderRadius: "4px",
    flexGrow: 1,
  },
  link: {
    textDecoration: "none",
    color: "#42A5F5",
    cursor: "pointer",
    fontSize: "12px",
  },
};

/**********************************************       TYPES       ******************************************/

type PersonalityOutputData = {
  link: string;
  name?: string;
  description?: string;
  photo?: string;
};

type PersonalityOutputClassNames = {
  container?: string;
  textHolder?: string;
  description?: string;
  name?: string;
  link?: string;
  photo?: string;
};

type PersonalityOutputStyles = {
  container?: CSSProperties;
  textHolder?: CSSProperties;
  description?: CSSProperties;
  name?: CSSProperties;
  link?: CSSProperties;
  photo?: CSSProperties;
};

type PersonalityOutputProps = {
  data: PersonalityOutputData;
  style?: PersonalityOutputStyles;
  classNames?: PersonalityOutputClassNames;
  config?: ErrConfig;
};

/**********************************************     FUNCTIONS     ******************************************/

const PersonalityOutput = ({
  data,
  style = {},
  classNames = {},
  config = { disableDefaultStyle: false },
}: PersonalityOutputProps): JSX.Element => {
  if (!data || !data.link) return <></>;

  const containerStyle = config.disableDefaultStyle
    ? style.container
    : { ...defaultStyle.container, ...style.container };
  const textHolderStyle = config.disableDefaultStyle
    ? style.textHolder
    : { ...defaultStyle.textHolder, ...style.textHolder };
  const nameStyle = config.disableDefaultStyle
    ? style.name
    : { ...defaultStyle.name, ...style.name };
  const descriptionStyle = config.disableDefaultStyle
    ? style.description
    : { ...defaultStyle.description, ...style.description };
  const linkStyle = config.disableDefaultStyle
    ? style.link
    : { ...defaultStyle.link, ...style.link };
  const photoStyle = config.disableDefaultStyle
    ? style.photo
    : { ...defaultStyle.photo, ...style.photo };

  const handleClick = () => {
    const win = window.open(data.link, "_blank");
    win?.focus();
  };

  return (
    <div
      style={containerStyle}
      className={classNames.container}
      onClick={handleClick}
    >
      <div style={textHolderStyle} className={classNames.textHolder}>
        {data.name && (
          <p style={nameStyle} className={classNames.name}>
            {parse(data.name)}
          </p>
        )}
        {data.description && (
          <p style={descriptionStyle} className={classNames.description}>
            {parse(data.description)}
          </p>
        )}
        <a href={data.link} style={linkStyle} className={classNames.link}>
          {data.link}
        </a>
      </div>
      {data.photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={data.photo}
          alt="image of person"
          style={photoStyle}
          className={classNames.photo}
        />
      )}
    </div>
  );
};

export default PersonalityOutput;
