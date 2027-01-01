import { getUnusedFiles } from "../api/getUnusedFiles";
import { UnusedFileList } from "./UnusedFileList";

export async function UnusedFiles() {
  return <UnusedFileList files={await getUnusedFiles()} />;
}
