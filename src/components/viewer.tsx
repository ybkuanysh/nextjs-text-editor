// import dynamic from "next/dynamic";

// const Output = dynamic(() => import("@/lib/vendor/editorjs-react-renderer"), {
//   ssr: false,
// });

import Output from "@/lib/vendor/editorjs-react-renderer";

interface EditorOutputProps {
  content: object;
}
export default function Viewer({ content }: EditorOutputProps) {
  return (
    <section className="flex flex-col justify-start items-start wysiwyg max-w-full overflow-x-hidden py-2.5 px-[20%]">
      <Output data={content as ErrOutputData} />
    </section>
  );
}
