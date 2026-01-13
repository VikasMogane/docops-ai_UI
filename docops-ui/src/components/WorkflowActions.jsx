import { completeStep, advanceWorkflow } from "../api/workflowApi";

export default function WorkflowActions({ documentId, workflow, refresh }) {

  const eventMap = {
    UPLOAD: "DOCUMENT_UPLOADED",
    TEXT_EXTRACTION: "TEXT_EXTRACTION_COMPLETED",
    AI_SUMMARY: "AI_SUMMARY_COMPLETED",
    HUMAN_REVIEW: "REVIEW_SUBMITTED",
    APPROVAL: "APPROVED",
    INDEXING: "INDEXING_DONE"
  };

  const complete = async () => {
    await completeStep(documentId);
    refresh();
  };

  const advance = async () => {
    const event = eventMap[workflow.currentStep];

    if (!event) {
      alert(`No valid event for step ${workflow.currentStep}`);
      return;
    }

    await advanceWorkflow(documentId, event);
    refresh();
  };

  return (
    <div>
      <button onClick={complete}>Complete Step</button>
      <button onClick={advance}>Advance Workflow</button>
    </div>
  );
}