// import { testContent } from "@/components/editor";
import Viewer from "@/components/viewer";
import { myTestDataSimpleText } from "@/lib/vendor/editorjs-react-renderer/my-test-data";

export default function ViewerPage() {
  return <Viewer content={myTestDataSimpleText} />;
}
