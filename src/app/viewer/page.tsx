// import { testContent } from "@/components/editor";
import Viewer from "@/components/viewer";
import { myTestData } from "@/lib/vendor/editorjs-react-renderer/my-test-data";

export default function ViewerPage() {
  return <Viewer content={myTestData} />;
}
