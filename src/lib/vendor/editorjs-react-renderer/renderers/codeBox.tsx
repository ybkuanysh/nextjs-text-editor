/** CodeBoxOutput
 *
 * @version 1.0.0
 * @created - 2020.02.12
 * @author - Adombang Munang Mbomndih (Bomdi) <dzedock@gmail.com> (https://bomdisoft.com)
 *
 * Version History
 * ---------------
 * @version 1.0.1 - 2020.07.17 - Add config parameter
 * @version 1.1.0 - 2021.04.11 - Add classNames parameter
 * @version 1.1.1 - 2021.04.12 - Add validation for config parameter
 * @version 1.1.2 - 2022.11.26 - Redefine types
 */

"use client";
//#region imports
import React, { createRef, useEffect, JSX } from "react";
import type { CSSProperties } from "react";
import parse from "html-react-parser";
//#endregion

/**********************************************      GLOBALS      ******************************************/

const injectHighlightJSScriptElement = () => {
  const highlightJSScriptURL =
    "https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@9.18.1/build/highlight.min.js";
  const highlightJSScriptElements = document.querySelectorAll("script");
  let isAlreadyIncluded = false;

  for (let i = 0; i < highlightJSScriptElements.length; i++) {
    if (highlightJSScriptElements[i].src.includes("highlight.min.js")) {
      isAlreadyIncluded = true;
      break;
    }
  }
  if (!isAlreadyIncluded) {
    const script = document.createElement("script");
    const head = document.querySelector("head");
    script.setAttribute("src", highlightJSScriptURL);

    if (head) head.appendChild(script);
  }
};

const injectHighlightJSCSSElement = (highlightJSCSSURL: string) => {
  const highlightJSCSSElements = document.querySelectorAll("link");
  let isAlreadyIncluded = false;

  for (let i = 0; i < highlightJSCSSElements.length; i++) {
    if (highlightJSCSSElements[i].href === highlightJSCSSURL) {
      isAlreadyIncluded = true;
      break;
    }
  }
  if (!isAlreadyIncluded) {
    const link = document.createElement("link");
    const head = document.querySelector("head");
    link.setAttribute("rel", "stylesheet");
    link.setAttribute("href", highlightJSCSSURL);

    if (head) head.appendChild(link);
  }
};

const defaultStyle: { [key: string]: CSSProperties } = {
  container: {
    width: "100%",
    padding: "0",
  },
  code: {
    width: "100%",
    minHeight: "30px",
    boxSizing: "border-box",
    textAlign: "left",
    // margin: "8px 0",
    // marginTop: "15px",
    padding: "10px 20px",
    // borderRadius: "2px 2px 2px 0",
    border: "none !important",
    outline: "none !important",
    fontSize: "14px",
  },
};

/**********************************************       TYPES       ******************************************/

type CodeBoxOutputData = {
  code: string;
  theme?: string;
  language?: string;
};

type CodeBoxOutputClassNames = {
  container?: string;
  code?: string;
};

type CodeBoxOutputStyles = {
  container?: CSSProperties;
  code?: CSSProperties;
};

type CodeBoxOutputProps = {
  data: CodeBoxOutputData;
  style?: CodeBoxOutputStyles;
  classNames?: CodeBoxOutputClassNames;
  config?: ErrConfig;
};

/**********************************************     FUNCTIONS     ******************************************/

const CodeBoxOutput = ({
  data,
  style = {},
  classNames = {},
  config = { disableDefaultStyle: false },
}: CodeBoxOutputProps): JSX.Element => {
  const codeAreaRef = createRef<HTMLElement>();
  useEffect(() => {
    if (!data || !codeAreaRef.current || typeof window === "undefined") return;
    let timerId: NodeJS.Timeout;

    if (data.theme) {
      injectHighlightJSCSSElement(data.theme);
    }
    injectHighlightJSScriptElement();

    const performHighlight = () => {
      if (window.hljs && codeAreaRef.current) {
        window.hljs.highlightBlock(codeAreaRef.current);
      } else {
        timerId = setTimeout(performHighlight, 250);
      }
    };

    performHighlight();

    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [codeAreaRef, data, data.code, data.theme]);

  if (!data || !data.code) return <></>;
  const containerStyle = config.disableDefaultStyle
    ? style.container
    : { ...defaultStyle.container, ...style.container };
  const codeStyle = config.disableDefaultStyle
    ? style.code
    : { ...defaultStyle.code, ...style.code };

  const language = data.language ? data.language : null;

  return (
    <pre style={containerStyle} className={classNames.container}>
      <code
        ref={codeAreaRef}
        style={codeStyle}
        className={`${language} ${classNames.code}`}
      >
        {parse(data.code)}
      </code>
    </pre>
  );
};

export default CodeBoxOutput;
