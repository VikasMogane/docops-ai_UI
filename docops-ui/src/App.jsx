import { useState } from "react";
import UploadDocument from "./components/UploadDocument";
import WorkflowView from "./components/WorkflowView";
import WorkflowActions from "./components/WorkflowActions";
import { getWorkflow } from "./api/workflowApi";

function App() {
  const [documentId, setDocumentId] = useState(null);
  const [workflow, setWorkflow] = useState(null);

  const refresh = async (docId = documentId) => {
    if (!docId) return;

    const res = await getWorkflow(docId);
    console.log("WORKFLOW:", res.data);
    setWorkflow(res.data);
  };

  return (
    <div>
      <h2>DocOps Minimal UI</h2>

      <UploadDocument
        onUploaded={async (id) => {
          setDocumentId(id);
          await refresh(id);
        }}
      />

      {workflow && (
        <>
          <WorkflowView workflow={workflow} />

          <WorkflowActions
            documentId={documentId}
            workflow={workflow}
            refresh={refresh}
          />
        </>
      )}
    </div>
  );
}

export default App