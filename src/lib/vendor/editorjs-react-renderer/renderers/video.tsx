/** VideoOutput
 *
 * @version 1.0.0
 * @created - 2020.09.28
 * @author - Tomáš Hylský <thylsky@gmail.com> (https://linktr.ee/thylsky)
 *
 * Version History
 * ---------------
 * @version 1.1.0 - 2021.04.11 - Add classNames parameter
 * @version 1.1.1 - 2021.04.12 - Add validation for config parameter
 * @version 1.1.2 - 2022.11.26 - Redefine types
 */

//#region imports
import React, { JSX } from "react";
import parse from "html-react-parser";
import type { CSSProperties } from "react";
//#endregion

/**********************************************      GLOBALS      ******************************************/

const defaultStyle: { [key: string]: CSSProperties } = {
  videoStyle: {
    maxWidth: "100%",
  },
  figureStyle: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    margin: "20px 0",
    width: "100%",
    maxWidth: "100%",
    overflow: "hidden",
    backgroundColor: "aliceblue",
    border: "1px solid #eee",
  },
  figcaptionStyle: {
    position: "absolute",
    top: "8px",
    right: "8px",
    padding: "5px 10px",
    fontSize: "12px",
    backgroundColor: "#2d333a",
    color: "white",
    borderRadius: "2px",
    cursor: "default",
  },
};

/**********************************************       TYPES       ******************************************/

type VideoOutputData = {
  url?: string;
  file?: { url: string };
  caption?: string;
  autoPlay?: boolean;
  muted?: boolean;
  controls?: boolean;
  stretched?: boolean;
  withBorder?: boolean;
  withBackground?: boolean;
};

type VideoOutputClassNames = {
  video?: string;
  figure?: string;
  figcaption?: string;
};

type VideoOutputStyles = {
  video?: CSSProperties;
  figure?: CSSProperties;
  figcaption?: CSSProperties;
};

type VideoOutputProps = {
  data: VideoOutputData;
  style?: VideoOutputStyles;
  classNames?: VideoOutputClassNames;
  config?: ErrConfig;
};

/**********************************************     FUNCTIONS     ******************************************/

const VideoOutput = ({
  data,
  style = {},
  classNames = {},
  config = { disableDefaultStyle: false },
}: VideoOutputProps): JSX.Element => {
  console.log(`dat: `, data);
  if (!data?.url && !data?.file?.url) {
    console.log(data);
    return <></>;
  }

  const videoStyle: CSSProperties = {
    width: data.stretched ? "100%" : undefined,
    ...(config.disableDefaultStyle
      ? style.video
      : { ...defaultStyle.videoStyle, ...style.video }),
  };

  const figureStyle: CSSProperties = {
    border: data.withBorder ? undefined : "none",
    backgroundColor: data.withBackground ? undefined : "transparent",
    ...(config.disableDefaultStyle
      ? style.figure
      : { ...defaultStyle.figureStyle, ...style.figure }),
  };

  const figcaptionStyle = config.disableDefaultStyle
    ? style.figcaption
    : { ...defaultStyle.figcaptionStyle, ...style.figcaption };

  return (
    <figure style={figureStyle} className={classNames.figure}>
      <video
        style={videoStyle}
        className={classNames.video}
        muted={data.muted}
        autoPlay={data.muted && data.autoPlay}
        controls={data.controls}
      >
        <source src={data.url || data.file?.url} />
        Your browser does not support the video tag.
      </video>
      {data.caption && (
        <figcaption style={figcaptionStyle} className={classNames.figcaption}>
          {parse(data.caption)}
        </figcaption>
      )}
    </figure>
  );
};

export default VideoOutput;
