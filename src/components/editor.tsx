"use client";

import { useEffect, useRef } from "react";
import Header from "@editorjs/header";
import Table from "@editorjs/table";
import { Button } from "@/components/ui/button";
import CodeBox from "@/lib/vendor/codebox";
import type EditorJS from "@editorjs/editorjs";
import { myTestData } from "@/lib/vendor/editorjs-react-renderer/my-test-data";

export default function Editor() {
  const ref = useRef<EditorJS>(null);

  const initializeEditor = async () => {
    const EditorJS = (await import("@editorjs/editorjs")).default;
    if (!ref.current) {
      ref.current = new EditorJS({
        holder: "editorjs",
        tools: {
          header: Header,
          table: Table,
          codeBox: {
            class: CodeBox,
            config: {
              themeURL:
                "https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.11.1/build/styles/github-dark.css",
            },
          },
        },
        data: myTestData,
        autofocus: true,
        placeholder: "Напишите что нибудь...",
      });
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      initializeEditor();

      return () => {
        if (ref.current) {
          ref.current.destroy();
        }
      };
    }
  });

  const save = () => {
    if (ref.current) {
      ref.current.save().then((outputData) => {
        console.log("Article data: ", outputData);
      });
    }
  };

  const readonly = () => {
    if (ref.current) {
      ref.current.readOnly.toggle();
    }
  };

  return (
    <div className="flex flex-col items-center px-10 py-5 ">
      <div
        id="editorjs"
        className="wysiwyg max-w-4xl w-full h-full border-gray-400"
      />
      <div className="flex flex-row items-center gap-5">
        <Button onClick={save}>Save</Button>
        <Button onClick={readonly}>Readonly</Button>
      </div>
    </div>
  );
}
